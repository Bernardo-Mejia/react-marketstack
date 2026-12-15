interface Props {
  FooterText: string;
}

export const CustomFooter = ({ FooterText }: Props) => {
  return (
    <footer className="mt-10 text-xs text-muted-foreground">
      {FooterText}
    </footer>
  );
};
