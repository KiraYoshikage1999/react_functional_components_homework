import "../App";

export function DescribeComponent(props) {
    const nameOfRestaurant = props.name || "Claude Mone";
    const AddressOfRestaurant = props.address || "RandomAvenu 33";
    const scoreOfRestaurant = props.score || "9.8/10";
    const typeOfKitchen = props.type || "French";
    const urlImageOfClaudeMone = props.img || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYzZ11HylCFqF-nqiVDTjaUmS6oQ08zZ6-XQ&s";
    return (
        <div className="ContainerOfDescribeComponent">
            <h1>{nameOfRestaurant}</h1>
            <br></br>
            <ul>
                <li>{AddressOfRestaurant}</li>
                <li>{scoreOfRestaurant}</li>
                <li>{typeOfKitchen}</li>
            </ul>
            <br></br>
            <img src={urlImageOfClaudeMone}></img>
        </div>
    );
}