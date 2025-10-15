import styles from '../styles/Presentation.module.css'
function Presentation(){

    return(
        <section className={styles.ContenedorPresentacion}>
            <h2 className = {styles.TituloResident}>Resident Evil</h2>
            <h2 id={styles.CuatroTitulo} className = {styles.TituloResident} >4</h2>
        </section>
    );
}
export default Presentation;