// Import Style
import style from "./Home.module.css"

// Import React
import { useContext, useState } from "react"

// Import Contexts
// import AuthContext from "../../context/AuthContext"
import PostContext from "../../context/PostsContext";

// Import Components
import PostCardSmall from "../../components/PostCardSmall/PostCardSmall";
import PostCardMedium from "../../components/PostCardMedium/PostCardMedium";
import InfoBanner from "../../components/InfoBanner/InfoBanner";

// Import Types
// Import Others




function Home() {
    const [ mostRelevantSelect] = useState(true);

    // POSTS-CONTEXT
    const postContext = useContext(PostContext)
    if (!postContext){throw new Error('Authentication Error');}
    const { posts, isPending, isError } = postContext;

    if (posts.length === 0  && !isPending) {
        
        return (
            <div className={style.postLoading} >
                <p>Parece que ocurrio un error . . .</p>
                <img src="/images/ErrorFirstLoad.png" alt="Gaucho tomando mates, tranquilo esperando que suceda algo." />
                <p>Por favor, intente recargar la pagina.</p>
            </div> 
        )}


    return ( 
    isPending || isError
        ? <div className={style.postLoading} >
            { isError ? <p>Parece que ocurrio un error . . .</p> :<p>Cargando publicaciones . . .</p> }
            <img src={isError ? "/images/ErrorFirstLoad.png" : "/images/PostsLoading.png" } alt="Gaucho tomando mates, tranquilo esperando que suceda algo." />
            { isError && <p>Por favor, intente recargar la pagina.</p> }
        </div> 
        : <>
            <main className={style.mainContainer}>

                <div className={style.carousel}>
                        <img src="/images/BannerImg.png" alt="Imagen panoramica de una persona sebando un mate."/>
                        <div className={style.slider}>
                                <h1>El mate, tradición que nos une</h1>
                                <h3>El comienzo de cada encuentro.</h3>
                        </div>
                </div>


                <section className={style.mostRelevant}>
                    <ul>
                        <li className={ mostRelevantSelect ? style.mostRelevantSelect : ""} > 
                            <button 
                            // onClick={() => setMostRelevantSelect(!mostRelevantSelect)}
                            >Novedades</button>
                        </li>
                        {/* <li className={ mostRelevantSelect ? "" : style.mostRelevantSelect } > 
                            <button onClick={() => setMostRelevantSelect(!mostRelevantSelect)}>Lo mas relevante</button>
                        </li> */}
                    </ul>
                    {posts.sort((a, b) => b.id - a.id).slice(0, 2).map(post => {
                        return (
                            <PostCardMedium
                                key={post.id}
                                id={post.id}
                                image={post.image}
                                title={post.title}
                                subtitle={post.subtitle}
                                category={post.category}
                                text={post.text}
                                published={post.published}
                                tags={post.tags}
                            />)})}
                </section>
                
                <section className={style.allPosts}>
                    <h2>Contenido</h2>
                    <p>Mantente al dia de las ultimas novedades...</p>
                    <div>
                        {posts.sort((a, b) => b.id - a.id).slice(2).map(post => {
                            return (
                                <PostCardSmall
                                    key={post.id}
                                    id={post.id}
                                    image={post.image}
                                    title={post.title}
                                    subtitle={post.subtitle}
                                    category={post.category}
                                    text={post.text}
                                    published={post.published}
                                    tags={post.tags}
                                />)})}
                    </div>
                </section>
            </main>
            <InfoBanner/>
        </>
    )}
    


export default Home


