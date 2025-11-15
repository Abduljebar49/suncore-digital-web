const SectionTitle = ({
  title,
  paragraph,
  size,
  font,
  color,
  center,
}: {
  title: string;
  paragraph: string;
  size: string;
  font: string;
  color?: string;
  center?: boolean;
  vAlign?: string;
}) => {
  const sizeClass = {
    small: "text-sm",
    medium: "text-lg",
    '5xl': "text-5xl",
  }[size] || "text-base";

  return (
    <>
      <div className="flex-1 relative">
        <p className={`${sizeClass} text-${color} font-medium mb-4 font-${font}`}>{paragraph}</p>
      </div>
    </>
  );
};

export default SectionTitle;
