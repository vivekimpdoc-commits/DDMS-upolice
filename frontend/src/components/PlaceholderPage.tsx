interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 flex items-center justify-center">
      <div className="text-center p-12 bg-white rounded-xl border border-gray-200 shadow-sm">
        <h1 className="text-2xl font-bold text-[#1a2942] mb-2">{title}</h1>
        <p className="text-gray-500">यह पृष्ठ निर्माणाधीन है। (This page is under construction.)</p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
