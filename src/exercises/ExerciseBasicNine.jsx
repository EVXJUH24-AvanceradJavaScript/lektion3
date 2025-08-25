export function Website() {
  return (
    <div>
      <Header />
      <Navbar />
      <div>
        <Sidebar />
        <MainContent />
      </div>
      <Footer />
    </div>
  );
}

function Header() {
  return <div>Header</div>;
}

function Sidebar() {
  return <div>Sidebar</div>;
}

function Navbar() {
  return <div>Navbar</div>;
}

function MainContent() {
  return <div>MainContent</div>;
}

function Footer() {
  return <div>Footer</div>;
}
