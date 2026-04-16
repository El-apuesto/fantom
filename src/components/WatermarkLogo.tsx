import { useLogoRotation } from '@/hooks/useLogoRotation';

interface WatermarkLogoProps {
  className?: string;
}

const WatermarkLogo = ({ className = '' }: WatermarkLogoProps) => {
  const { currentLogo } = useLogoRotation();

  return (
    <div className={`watermark-logo ${className}`}>
      <img 
        src={currentLogo} 
        alt="" 
        className="w-full h-full object-contain"
        aria-hidden="true"
      />
    </div>
  );
};

export default WatermarkLogo;