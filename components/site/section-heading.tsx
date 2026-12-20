type SectionHeadingProps = {
  id: string;
  children: string;
};

export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.05] tracking-[-0.02em]"
    >
      {children}
    </h2>
  );
}
