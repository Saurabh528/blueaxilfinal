import ServiceTitle from './ServiceTitle';
import ServiceDescription from './ServiceDescription';

interface ServiceContentProps {
  title: string;
  description: string;
}

export default function ServiceContent({ title, description }: ServiceContentProps) {
  return (
    <div className="p-6">
      <ServiceTitle title={title} />
      <ServiceDescription description={description} />
    </div>
  );
}