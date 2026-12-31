// A project opened from the Projects page shows in a window over the list (@modal).
// The same address opened directly, or reloaded, shows the full page.
export default function WorkLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
