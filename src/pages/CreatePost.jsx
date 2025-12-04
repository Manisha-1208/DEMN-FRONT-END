import { postsAPI } from '../services/api';
import { useContentUpload } from '../hooks/useContentUpload';
import CreateContentForm from '../components/CreateContentForm';
import ImageIcon from '@mui/icons-material/Image';

const CreatePost = () => {
  const hookResult = useContentUpload(
    'post',
    { create: postsAPI.createPost },
    {
      maxBytes: 5 * 1024 * 1024, // 5 MB (backend limit)
      allowedExt: ['png', 'jpg', 'jpeg', 'gif', 'webp'],
      contentField: 'image',
      contentType: 'image',
      title: 'Create Post',
      analyzeMessage: 'Analyzing image...',
      readyMessage: 'Image analyzed! Ready to post.',
    }
  );

  return (
    <CreateContentForm
      contentType="post"
      title="Create Post"
      icon={<ImageIcon />}
      emptyStateIcon={<ImageIcon sx={{ fontSize: 36 }} />}
      emptyStateText={
        <>
          <strong>Upload Image</strong>
          Drag & drop or tap to select
        </>
      }
      placeholder="Analyzing image..."
      captionPlaceholder="Write a caption for your post..."
      hookResult={hookResult}
    />
  );
};

export default CreatePost;
