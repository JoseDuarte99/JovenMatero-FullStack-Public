// Import Style
import style from "./PostCardMedium.module.css"

// Import React
import { Link } from "react-router"

// Import Contexts
// Import Components
// Import Types
import type { PostType } from "../../types/Types"

// Import Others
import { TagSvg } from "../SvgIcons/SvgIcons"
import { normalizeString } from "../../features/Features";


function PostCardMedium( props:PostType ) {
    const {title, subtitle, text, category, image, published, tags} = props


    return (
        <Link to={`/post/${normalizeString(title)}`} className={style.cardMedium} onClick={() => window.scrollTo({ top: 0, behavior: "smooth"})}>
            <div>
                <h1>{title}</h1>
                <h3>{subtitle}</h3>
                <span>{category.name}</span>
                <p dangerouslySetInnerHTML={{ __html: text }} />
                <span className={style.published}>
                    {new Date(published).toLocaleString("es-AR", {
                        day: "numeric",
                        month: "numeric",
                        year: "numeric",
                    })}
                </span>
                <div className={style.allTags}>
                    {tags.map(tag => (<span key={tag.id} className={style.tags}><TagSvg/>{tag.name}</span>))}
                </div>
            </div>
            <img src={image} alt={title}/>
        </Link>
    )
}

export default PostCardMedium