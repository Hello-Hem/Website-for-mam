export default function StudentCard({ student }) {
    const {
        id,
        image,
        name,
        RollNo,
        Phone,
        Email
    } = student;
    return (
            <div className="item-student">
                <img src={image}></img>
                <h3>{name}</h3>
                <p>{RollNo}</p>
                <p>{Phone}</p>
                <p>{Email}</p>
            </div>
    );
}

