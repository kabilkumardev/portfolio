import { useCallback, useState } from 'react';
import { PROFILE_DATA } from '../data/profile';

interface ResumeDownloadState {
  isChecking: boolean;
  notice: string | null;
  triggerDownload: () => Promise<void>;
  dismissNotice: () => void;
}

export function useResumeDownload(): ResumeDownloadState {
  const [isChecking, setIsChecking] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const triggerDownload = useCallback(async () => {
    setIsChecking(true);
    setNotice(null);

    try {
      for (const candidatePath of PROFILE_DATA.resumeCandidates) {
        const response = await fetch(candidatePath, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') ?? '';
        if (response.ok && contentType.toLowerCase().includes('pdf')) {
          const filename = candidatePath.replace('/', '');
          const link = document.createElement('a');
          link.href = candidatePath;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          return;
        }
      }

      setNotice(
        'Resume PDF is not in public assets yet. Place your PDF file at public/Kabil_Kumar_M_Resume.pdf (or public/resume.pdf) to enable direct download.'
      );
    } catch {
      setNotice(
        'Resume PDF is not in public assets yet. Place your PDF file at public/Kabil_Kumar_M_Resume.pdf (or public/resume.pdf) to enable direct download.'
      );
    } finally {
      setIsChecking(false);
    }
  }, []);

  const dismissNotice = useCallback(() => {
    setNotice(null);
  }, []);

  return { isChecking, notice, triggerDownload, dismissNotice };
}
