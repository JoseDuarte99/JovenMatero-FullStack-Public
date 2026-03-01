// Import Style
import style from "./Terms.module.css"

// Import React

// Import Contexts
// Import Components
// Import Types
// Import Others


function Terms() {
    
    const email = ""
    // const cuit = ""


    return (
            <div>
                <section className={style.infoSection}>
                <h2>1. Información General</h2>
                <p>
                    Terminos y condiciones de uso.
                    <strong> {email}</strong>
                </p>
                </section>
            </div>    )
}

export default Terms
