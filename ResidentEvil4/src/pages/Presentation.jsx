import styles from '../styles/Presentation.module.css'
import Principal from './Principal';
import { useEffect, useState } from 'react';
function Presentation(){
    const [mostrarPagina, setMostrarPagina] = useState(false);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setMostrarPagina(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  if (mostrarPagina) {
    return <Principal />;
  }

    return(
        <section className={styles.ContenedorPresentacion}>
            <h2 className = {styles.TituloResident}>Resident Evil</h2>
            <h2 id={styles.CuatroTitulo} className = {styles.TituloResident} >4</h2>
        </section>
    );
}
export default Presentation;