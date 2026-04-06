import Header from './Header';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-gray-800 text-white p-4 text-center mt-12">
        <p>&copy; {new Date().getFullYear()} Genesis Blog. All rights reserved.</p>
      </footer>
    </>
  );
}
