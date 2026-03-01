// Import Style
import style from "./PrivacyPolicy.module.css"

// Import React

// Import Contexts
// Import Components
// Import Types
// Import Others


function PrivacyPolicy() {
    
    const email = "email"
    const url = "url"

    // const cuit = ""

    return (

            <div>
                <section className={style.infoSection}>
                <h2>1. Información General</h2>
                <p>
                    Politicas de privacidad.
                    <strong> {url}</strong>
                </p>
                </section>
            </div>
    )
}

export default PrivacyPolicy

