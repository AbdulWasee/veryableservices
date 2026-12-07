
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LucideIcon } from 'lucide-react';
import { asset } from '@/lib/utils';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  image?: string;
}

const ServiceCard = ({ title, description, icon: Icon, path, image }: ServiceCardProps) => {
  return (
    <div className="service-card overflow-hidden">
      {image ? (
        <div className="relative h-48 mb-4">
          <img
            src={asset(image)}
            alt={title}
            className="w-full h-full object-cover rounded-lg"
            onError={(e) => {
              // Fallback to icon if image fails to load
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden">
            <Icon className="text-clean-cyan h-12 w-12" />
          </div>
        </div>
      ) : (
        <Icon className="text-clean-cyan mb-4 h-12 w-12" />
      )}
      <h3 className="text-xl font-semibold mb-2 text-clean-black">{title}</h3>
      <p className="text-clean-black mb-4">{description}</p>
      <Link to={path}>
        <Button className="w-full bg-clean-green hover:bg-clean-green/90 text-white">
          Learn More
        </Button>
      </Link>
    </div>
  );
};

export default ServiceCard;
