import '../Styles/style-data.css';
const StaticComponent = () => {
    const items = ["Manzana", "Banana", "Cereza"];
    return (
        <ul className="estatic">
            <h3>Datos estaticos</h3>
            {
            items.map((item, index) => (
                <li key={index}>{item}</li>
            ))
            }
        </ul>
    )
}

export default StaticComponent 