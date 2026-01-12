export default async function Users(){
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    return(
        <div className="mx-auto my-auto p-10">
            <h1 className="text-center text-4xl underline pb-5 font-bold">All the <span className="text-amber-300">USERS</span> Information</h1>
            <ul className="border-7 border-double border-amber-300 px-4 py-5 rounded-2xl flex flex-row gap-10">{users.map((user: {id: number; name: string}) => (
                <li className="bg-white  text-xl text-center font-bold rounded-2xl px-2 py-3 text-green-400" key={user.id}>
                    <h3>{user.name}</h3>
                </li>
            ))}</ul>
        </div>
    );
};