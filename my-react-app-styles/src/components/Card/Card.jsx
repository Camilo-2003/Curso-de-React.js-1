// import './styles.css'
// import styles from './Card.module.css'
import sas from './Card.module.scss'
const Card = () => {

    return (
        <div className={sas.card}>
            <img src="https://wallpapers.com/images/hd/cr7-glowing-red-jersey-6otw8hvrj98pugyc.jpg" alt="imagen de cr7" />
            <h2>CR7</h2>
            <p>El mejor futbolista del mundo, también conocido como Mr Champions.</p>
            <a href="https://es.wikipedia.org/wiki/Cristiano_Ronaldo">Ver más</a>
        </div>
    )
}

export default Card