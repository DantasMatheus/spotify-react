import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Footer from './components/Footer/Footer';
import Main from './components/Main/Main';
import About from './components/About/About';


function App() {
  const currentPath = window.location.pathname.replace(process.env.PUBLIC_URL, '').replace(/\/$/, '');
  const isAboutPage = currentPath === '/sobre-mim';

  return (
    <div>
      <Sidebar />
      <Header />
      {isAboutPage ? <About /> : <Main />}
      <Footer />
    </div>
  );
}

export default App;
