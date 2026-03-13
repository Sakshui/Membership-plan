import { Button } from "@src/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HeadingSectionProps {
  heading: string;
  subheading: string;
  props?:  React.ReactElement | React.ReactElement[];
  children?: React.ReactElement | React.ReactElement[];
  isBack?: boolean;
}

const HeadingSection: React.FC<HeadingSectionProps> = ({ heading, subheading, props, children, isBack = false }) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between gap-2 bg-white shadow-sm border-b py-4 px-6">
      <div className="flex items-center gap-2 justify-between">
        {isBack && (
          <Button
          variant={"ghost"}
            onClick={() => navigate(-1)} // 👈 navigates to previous page
            className="p-3 rounded hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </Button>
        )}
        <div>
          <h1 className="text-2xl font-medium text-gray-900">{heading}</h1>
          <p className="text-sm text-gray-600 mt-1">{subheading}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        {children}
        {props}
      </div>

    </div>
  );
};

export default HeadingSection;