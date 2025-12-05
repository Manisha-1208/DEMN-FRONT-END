import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient, keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { Box, useMediaQuery, useTheme as useMuiTheme } from '@mui/material';
import { usersAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import ProfileHeader from './components/ProfileHeader';
import ProfileSettings from './components/ProfileSettings';
import ProfileTabs from './components/ProfileTabs';
import AISearchSection from './components/AISearchSection';
import ContentGrid from './components/ContentGrid';
import { SkeletonProfile, EmptyState } from '../../components/feedback';
import EditProfileModal from '../../components/EditProfileModal';
import { compressProfilePicture } from '../../utils/imageCompression';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser, updateUser, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const { showSnackbar } = useNotifications();
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const queryClient = useQueryClient();

  // Debug: Log username parameter and validate
  useEffect(() => {
    if (username && username !== 'undefined' && username !== 'null') {
      console.log('[Profile] Loading profile for username:', username);
    } else {
      console.error('[Profile] Invalid username parameter in URL:', username);
    }
  }, [username]);

  const [activeTab, setActiveTab] = useState('posts');
  const [uploadingPicture, setUploadingPicture] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const fileInputRef = useRef(null);

  // AI Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [searchMetadata, setSearchMetadata] = useState(null);

  const isOwnProfile = currentUser?.username === username;

  // --- REACT QUERY HOOKS ---

  // 1. Fetch User Profile
  const {
    data: user,
    isLoading: userLoading,
    error: userError
  } = useQuery({
    queryKey: ['user', username],
    queryFn: async () => {
      if (!username || username === 'undefined' || username === 'null') {
        throw new Error('Username is required');
      }
      try {
        console.log('[Profile] Fetching user profile for:', username);
        const res = await usersAPI.getUserProfile(username);
        console.log('[Profile] Profile response:', res.data);
        if (!res.data?.user) {
          throw new Error('Invalid response: user data not found');
        }
        return res.data.user;
      } catch (error) {
        console.error('[Profile] Error fetching profile:', error);
        // Re-throw with more context
        if (error.response?.status === 404) {
          throw new Error('User not found');
        }
        throw error;
      }
    },
    enabled: !!username && username !== 'undefined' && username !== 'null', // Only fetch if username is valid
    placeholderData: keepPreviousData, // React Query v5: Keep previous data while fetching to prevent flash
    retry: (failureCount, error) => {
      // Don't retry on 404 (user not found) or if username is missing
      if (error.response?.status === 404 || error.message === 'Username is required') {
        return false;
      }
      return failureCount < 2;
    },
  });

  // 2. Fetch User Posts with pagination
  const {
    data: postsData,
    isLoading: postsLoading,
    fetchNextPage: fetchMorePosts,
    hasNextPage: hasMorePosts,
    isFetchingNextPage: isFetchingMorePosts,
  } = useInfiniteQuery({
    queryKey: ['posts', username],
    enabled: !!user,
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const res = await usersAPI.getUserPosts(username, pageParam);
      return res.data;
    },
    getNextPageParam: (lastPage) => {
      if (!lastPage || !lastPage.pages || !lastPage.current_page) {
        return undefined;
      }
      const nextPage = lastPage.current_page + 1;
      return nextPage <= lastPage.pages ? nextPage : undefined;
    }
  });

  const posts = useMemo(() => postsData?.pages?.flatMap((page) => page?.posts || []) || [], [postsData]);

  // 3. Fetch User Reels with pagination
  const {
    data: reelsData,
    isLoading: reelsLoading,
    fetchNextPage: fetchMoreReels,
    hasNextPage: hasMoreReels,
    isFetchingNextPage: isFetchingMoreReels,
  } = useInfiniteQuery({
    queryKey: ['reels', username],
    enabled: !!user,
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const res = await usersAPI.getUserReels(username, pageParam);
      return res.data;
    },
    getNextPageParam: (lastPage) => {
      if (!lastPage || !lastPage.pages || !lastPage.current_page) {
        return undefined;
      }
      const nextPage = lastPage.current_page + 1;
      return nextPage <= lastPage.pages ? nextPage : undefined;
    }
  });

  const reels = useMemo(() => reelsData?.pages?.flatMap((page) => page?.reels || []) || [], [reelsData]);

  // Mutation for Profile Picture
  const uploadPictureMutation = useMutation({
    mutationFn: usersAPI.uploadProfilePicture,
    onSuccess: (response) => {
      // Backend returns: { user: {...}, profile_picture: "..." }
      const updatedUser = response.data.user || response.data;

      // Update React Query Cache
      queryClient.setQueryData(['user', username], updatedUser);

      // Update Auth Context if it's the logged-in user - use full updated user object
      if (isOwnProfile && updatedUser) {
        // Use the complete updated user object to ensure all fields are preserved
        updateUser(updatedUser);
      }
      showSnackbar('Profile picture updated! ✨', 'success');
      setUploadingPicture(false);
    },
    onError: (err) => {
      const msg = err.response?.data?.error || 'Failed to upload picture';
      showSnackbar(msg, 'error');
      setUploadingPicture(false);
    }
  });

  // --- EFFECTS ---

  // Set page title
  useEffect(() => {
    if (user) {
      document.title = `${user.username} - D.E.M.N`;
    } else {
      document.title = 'Profile';
    }
  }, [user]);

  // Listen for content processing completion (Refetch personal content)
  useEffect(() => {
    const handleContentComplete = (event) => {
      const { verificationStatus } = event.detail;
      if (verificationStatus === 'not_applicable') {
        console.log('[Profile] Content processed, refreshing profile data...');
        queryClient.invalidateQueries(['posts', username]);
        queryClient.invalidateQueries(['reels', username]);
        queryClient.invalidateQueries(['user', username]); // Update counts
      }
    };

    window.addEventListener('content-processing-complete', handleContentComplete);
    return () => window.removeEventListener('content-processing-complete', handleContentComplete);
  }, [queryClient, username]);

  // --- HANDLERS ---

  const handleFollowChange = (newIsFollowing, newCount) => {
    // Optimistically update the user cache
    queryClient.setQueryData(['user', username], (oldUser) => ({
      ...oldUser,
      is_following: newIsFollowing,
      followers_count: newCount
    }));
  };

  const handleProfileUpdated = (partialUser, options = {}) => {
    if (!partialUser) return;

    // Merge partial updates into cached profile for immediate UI feedback
    const mergedUser = queryClient.setQueryData(['user', username], (prev) => {
      if (!prev) return partialUser;
      return {
        ...prev,
        ...partialUser,
        stats: {
          ...prev?.stats,
          ...partialUser?.stats,
        },
      };
    }) ?? partialUser;

    // Keep auth context synchronized when viewing own profile
    if (currentUser?.id && (partialUser.id ?? mergedUser?.id) === currentUser.id) {
      updateUser((prevAuthUser) => ({
        ...prevAuthUser,
        ...partialUser,
        stats: {
          ...prevAuthUser?.stats,
          ...partialUser?.stats,
        },
      }));
    }

    // Refresh from server after confirmed success to avoid stale data
    if (!options.optimistic && !options.rollback) {
      queryClient.invalidateQueries({ queryKey: ['user', username], exact: true });
    }
  };

  const handleProfilePictureClick = () => {
    if (isOwnProfile) {
      fileInputRef.current?.click();
    }
  };

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showSnackbar('Please select an image file', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showSnackbar('Image size must be less than 5MB', 'error');
      return;
    }

    setUploadingPicture(true);

    try {
      const compressedFile = await compressProfilePicture(file);

      const formData = new FormData();
      formData.append('profile_picture', compressedFile);

      // Trigger mutation
      uploadPictureMutation.mutate(formData);
    } catch (err) {
      console.error('Compression error:', err);
      showSnackbar('Failed to process image.', 'error');
      setUploadingPicture(false);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAISearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearching(true);
    setSearchError('');
    setSearchResults(null);
    setSearchMetadata(null);

    try {
      const response = await usersAPI.aiSearchPosts(username, searchQuery);

      // New backend response format: structured JSON with real post/reel data
      // Response includes: results, search_method, structured_filters, semantic_query_used, optimization_stats
      setSearchResults(response.data.results || []);

      // Store search metadata for optional display
      setSearchMetadata({
        search_method: response.data.search_method,
        structured_filters: response.data.structured_filters,
        semantic_query_used: response.data.semantic_query_used,
        optimization_stats: response.data.optimization_stats,
      });
    } catch (err) {
      console.error('AI Search failed:', err);
      setSearchError(err.response?.data?.error || 'Failed to search.');
    } finally {
      setSearching(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
    setSearchError('');
    setSearchMetadata(null);
  };

  // Settings handlers
  const handleSettingsOpen = useCallback(() => setIsSettingsOpen(true), []);
  const handleSettingsClose = useCallback(() => setIsSettingsOpen(false), []);
  const handleEditProfileOpen = useCallback(() => {
    setIsEditProfileOpen(true);
    setIsSettingsOpen(false);
  }, []);
  const handleEditProfileClose = useCallback(() => setIsEditProfileOpen(false), []);
  const handleLogout = useCallback(() => {
    logout();
    setIsSettingsOpen(false);
  }, [logout]);
  const handleThemeToggle = useCallback(() => {
    toggleTheme();
    setIsSettingsOpen(false);
  }, [toggleTheme]);

  // --- RENDER HELPERS ---

  // Memoize content to prevent unnecessary re-renders
  // IMPORTANT: All hooks must be called before any conditional returns
  const isSearchMode = searchResults !== null;

  const content = useMemo(() => {
    if (searchResults !== null) {
      return searchResults;
    }
    return activeTab === 'posts' ? posts : reels;
  }, [searchResults, activeTab, posts, reels]);

  const isLoadingContent = useMemo(() => {
    if (searchResults !== null) {
      return false;
    }
    if (activeTab === 'posts') {
      return postsLoading && posts.length === 0;
    }
    return reelsLoading && reels.length === 0;
  }, [searchResults, activeTab, postsLoading, reelsLoading, posts.length, reels.length]);

  const hasMoreContent = useMemo(() => {
    if (isSearchMode) {
      return false;
    }
    return activeTab === 'posts' ? Boolean(hasMorePosts) : Boolean(hasMoreReels);
  }, [isSearchMode, activeTab, hasMorePosts, hasMoreReels]);

  const isLoadingMoreContent = useMemo(() => {
    if (isSearchMode) {
      return false;
    }
    return activeTab === 'posts' ? isFetchingMorePosts : isFetchingMoreReels;
  }, [isSearchMode, activeTab, isFetchingMorePosts, isFetchingMoreReels]);

  const handleLoadMoreContent = useCallback(() => {
    if (isSearchMode) {
      return;
    }
    if (activeTab === 'posts' && hasMorePosts) {
      fetchMorePosts();
    } else if (activeTab === 'reels' && hasMoreReels) {
      fetchMoreReels();
    }
  }, [isSearchMode, activeTab, hasMorePosts, hasMoreReels, fetchMorePosts, fetchMoreReels]);

  // Memoize the onUpdate callback to prevent PostCard re-renders
  const handlePostUpdate = useCallback(() => {
    queryClient.invalidateQueries(['posts', username]);
    queryClient.invalidateQueries(['reels', username]);
    queryClient.invalidateQueries(['user', username]);
  }, [queryClient, username]);

  // Show error only if it's a real error (not just loading)
  if (userError && !userLoading) {
    const isNotFound = userError.response?.status === 404 ||
      userError.message === 'User not found' ||
      (userError.response?.data?.error && userError.response.data.error.includes('not found'));

    if (isNotFound || !user) {
      return (
        <Box sx={{ maxWidth: 1200, margin: '0 auto', padding: { xs: 2, sm: 3 } }}>
          <EmptyState
            title="User not found"
            description="The user you are looking for does not exist or has been removed."
            actionLabel="Go Home"
            actionLink="/"
          />
        </Box>
      );
    }

    // For other errors, show error message
    return (
      <Box sx={{ maxWidth: 1200, margin: '0 auto', padding: { xs: 2, sm: 3 } }}>
        <EmptyState
          title="Error loading profile"
          description={userError.response?.data?.error || userError.message || 'Failed to load user profile'}
          actionLabel="Try Again"
          onAction={() => window.location.reload()}
        />
      </Box>
    );
  }

  // If still loading, show skeleton
  if (userLoading || !user) {
    return <SkeletonProfile />;
  }

  return (
    <Box sx={{ maxWidth: 1200, margin: '0 auto', padding: { xs: 2, sm: 3 } }}>
      <ProfileHeader
        user={user}
        isOwnProfile={isOwnProfile}
        isMobile={isMobile}
        uploadingPicture={uploadingPicture}
        fileInputRef={fileInputRef}
        onProfilePictureClick={handleProfilePictureClick}
        onProfilePictureChange={handleProfilePictureChange}
        onFollowChange={handleFollowChange}
        onSettingsOpen={handleSettingsOpen}
      />

      <ProfileTabs
        activeTab={activeTab}
        onChange={(e, newValue) => setActiveTab(newValue)}
      />

      {isOwnProfile && (
        <AISearchSection
          searchQuery={searchQuery}
          searching={searching}
          searchError={searchError}
          searchResults={searchResults}
          searchMetadata={searchMetadata}
          onSearchChange={(e) => {
            const value = e.target.value;
            // Client-side validation: Backend limits search to 100 chars
            if (value.length <= 100) {
              setSearchQuery(value);
            }
          }}
          onSearchSubmit={handleAISearch}
          onClearSearch={handleClearSearch}
        />
      )}

      <ContentGrid
        isLoading={isLoadingContent}
        content={content}
        searchResults={searchResults}
        activeTab={activeTab}
        onPostUpdate={handlePostUpdate}
        hasMore={hasMoreContent}
        onLoadMore={hasMoreContent ? handleLoadMoreContent : undefined}
        isLoadingMore={isLoadingMoreContent}
      />

      {/* Settings Drawer - Mobile Only */}
      <ProfileSettings
        isOpen={isSettingsOpen}
        onClose={handleSettingsClose}
        isDarkMode={isDarkMode}
        onThemeToggle={handleThemeToggle}
        onEditProfile={handleEditProfileOpen}
        onLogout={handleLogout}
      />

      {/* Edit Profile Modal */}
      {isOwnProfile && user && (
        <EditProfileModal
          isOpen={isEditProfileOpen}
          onClose={handleEditProfileClose}
          user={user}
          onProfileUpdated={handleProfileUpdated}
        />
      )}
    </Box>
  );
};

export default Profile;