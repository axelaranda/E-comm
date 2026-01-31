type Props = { label?: string; className?: string };

export default function LoadProvider({ className = "" }: Props) {
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className={`loading loading-spinner text-info loading-sm`}/>
    </div>
  );
}
