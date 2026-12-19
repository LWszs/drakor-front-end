import {Link} from "react-router";

function RenderList({listData,title,imgStyle}){

    /* Render List */
    const renderList = listData.map((data) => {
        return(
            <li key={data.id} className="w-full max-w-62.5 mb-2">
                <figure>
                    <Link to={data.link} className="cursor-pointer active:opacity-80">
                        <img 
                            src={data.image} 
                            alt={data.title} 
                            className={`${imgStyle ? imgStyle : "w-full aspect-3/4 mb-2 rounded-lg"} hover:scale-105`}/>
                        <figcaption className="truncate">
                            {data.title}
                        </figcaption>
                    </Link>
                </figure>
            </li>
        );
    });

    return(
        <section className=" text-blue-text p-4 xsm:m-5 xl-40 font-bold">
                <h2 className="text-2xl mb-10 xl:ml-5 2xl:ml-11">{title}</h2>
                <ul className="grid grid-cols-2 xsm:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 justify-items-center gap-4">
                    {renderList}
                </ul>
            </section>
    );
}

export default RenderList;