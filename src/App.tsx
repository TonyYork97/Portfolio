import { useEffect, useState } from 'react'
import { Home } from './pages/Home'
import { Header } from './components/Header'
import { ButtonScroll } from './components/ButtonScroll'
import { Loader } from './components/Loader'
import './styles/App.scss'
import { YMInitializer } from 'react-yandex-metrika'


// interface ILocation {
//   latitude: number;
//   longitude: number;
// }
// interface IUserInfo {
//   location: ILocation | null
//   visitTime: string | null
//   language: string | null
//   userAgent: string | null
// }

function App() {
  const [isLoading, setIsLoading] = useState(true)

  // const [userInfo, setUserInfo] = useState<IUserInfo>({
  //   location: null,
  //   visitTime: null,
  //   language: null,
  //   userAgent: null
  // });

  // useEffect(() => {
  //   // Собираем время захода
  //   const visitTime = new Date().toISOString();

  //   // Определяем язык пользователя
  //   const language = navigator.language || null;
  //   const userAgent = navigator.userAgent || null

  //   // Получаем местоположение пользователя
  //   if ('geolocation' in navigator) {
  //     navigator.geolocation.getCurrentPosition(
  //       (position) => {
  //         const { latitude, longitude } = position.coords;
  //         setUserInfo({
  //           location: { latitude, longitude },
  //           visitTime,
  //           language,
  //           userAgent
  //         });
  //       },
  //       (error) => {
  //         console.error('Ошибка при получении геолокации:', error.message);
  //         setUserInfo({
  //           location: null,
  //           visitTime,
  //           language,
  //           userAgent
  //         });
  //       }
  //     );
  //   } else {
  //     console.warn('Геолокация не поддерживается браузером');
  //     setUserInfo({
  //       location: null,
  //       visitTime,
  //       language,
  //       userAgent
  //     });
  //   }
  // }, []);

  useEffect(() => {
    const handleLoad = () => {
      const loaderTimeout = setTimeout(() => {
        setIsLoading(false);
      }, 1000);

      return () => {
        clearTimeout(loaderTimeout);
      };
    };

    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  if (isLoading) {
    return <Loader />
  }
  return (
    <div className="App">
      <YMInitializer
        accounts={[103541907]}   // ваш ID счётчика
        options={{
          clickmap: true,
          trackLinks: true,
          accurateTrackBounce: true,
          webvisor: true
        }}
      />
      <Header />
      <Home />
      <ButtonScroll />
    </div>
  )
}

export default App
