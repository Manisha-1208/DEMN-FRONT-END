import { reelsAPI } from '../services/api';
import { useContentUpload } from '../hooks/useContentUpload';
import CreateContentForm from '../components/CreateContentForm';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';

const CreateReel = () => {
  const hookResult = useContentUpload(
    'reel',
    { create: reelsAPI.createReel },
    {
      maxBytes: 20 * 1024 * 1024, // 20 MB (backend limit)
      allowedExt: ['mp4', 'mov', 'avi', 'webm'],
      contentField: 'video',
      contentType: 'video',
      title: 'Create Reel',
      analyzeMessage: 'Analyzing video...',
      readyMessage: 'Video analyzed! Ready to post.',
    }
  );

  return (
    <CreateContentForm
      contentType="reel"
      title="Create Reel"
      icon={<VideoLibraryIcon />}
      emptyStateIcon={<VideoLibraryIcon sx={{ fontSize: 36 }} />}
      emptyStateText={
        <>
          <strong>Upload Video</strong>
          MP4, MOV, AVI, WEBM • Max 20MB
        </>
      }
      placeholder="Analyzing video..."
      captionPlaceholder="Write a caption for your reel..."
      hookResult={hookResult}
    />
  );
};

export default CreateReel;
