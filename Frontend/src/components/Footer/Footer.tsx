// Import Style
import style from "./Footer.module.css"

// Import React
import { Link } from "react-router"
import { useContext, useState } from "react";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";

// Import Others
import { subscriptionService } from "../../api/services";

// Import Contexts
import TermsOrPrivacyContext from "../../context/TermsOrPrivacyContext";

// Import Components
// Import Types


type DjangoErrorsType = {
    email?: string[];
}

function Footer() {
    
    const [ subscriptionError, setSubscriptionError] = useState<DjangoErrorsType>({});
    const [ subscribedEmail, setSubscribedEmail ] = useState("");
    
    
    // TERMS-OR-PRIVACY-CONTEXT
    const termsOrPrivacyContext = useContext(TermsOrPrivacyContext)
    if (!termsOrPrivacyContext){throw new Error('TermsAndPrivacy Error');}
    const { setTermsOrPrivacy } = termsOrPrivacyContext;


    const subscriptionMutate = useMutation({
        mutationKey: ["subscription"],
        mutationFn: () => subscriptionService(subscribedEmail),
        onMutate: () => {
            const id = toast.loading("Cargando..."); 
            return { toastId: id }; 
        },
        onSuccess: (_data, _variables, context) => {
            toast.dismiss(context.toastId);
            toast.success("Te enviamos un correo para confirmar!");
            setSubscribedEmail("");
        },
        onError: (error: DjangoErrorsType, _variables, context) => {
            setSubscriptionError(error)
            toast.dismiss(context!.toastId);
            toast.error(error.email || "Algo malo sucedio, vuelva a intentar en unos minutos.");
        },
        
    });
    
    const handleSubscription = (e: React.FormEvent) => {
        e.preventDefault()
        subscriptionMutate.mutate()
    }
    
    return (
        <footer className={style.footer}>
            <section className={style.information}>
                <div>
                    <img src="/images/TermoMate.png" alt="Un Termo, junto a un Mate" onClick={() => window.scrollTo({ top: 0, behavior: "smooth"})}/>
                    <div className={style.termsAndCPrivacy}>
                        <Link to="/catalog" onClick={ () => {setTermsOrPrivacy(false); window.scrollTo({ top: 0, behavior: "smooth"})} } >Catalogo</Link>
                        <Link to="/about" onClick={ () => {setTermsOrPrivacy(false); window.scrollTo({ top: 0, behavior: "smooth"})} } >Acerca de nosotoros</Link>
                        <Link to="/terms_and_privacy" onClick={ () => {setTermsOrPrivacy(false); window.scrollTo({ top: 0, behavior: "smooth"})} } >Política de privacidad</Link>
                        <Link to="/terms_and_privacy" onClick={ () => {setTermsOrPrivacy(true); window.scrollTo({ top: 0, behavior: "smooth"})} } >Terminos y Condiciones</Link>                    
                    </div>
                </div>
                <div className={style.socialNetworks}>
                    <Link to={"https://www.instagram.com/jovenmatero/#"}>{InstagramSvg}</Link>
                    <Link to={"https://www.facebook.com.ar/share/1A2YbPoZK7/"}>{FacebookSvg}</Link>
                    <Link to={"https://wa.me/c/5493624082562/"}>{WhatsappSvg}</Link>
                </div>
                <div className={style.subscription}>
                    <form onSubmit={handleSubscription} id="suscripcionForm">
                        <div>
                            <input type="email" 
                            placeholder="Correo electronico"    
                            value={subscribedEmail}
                            onChange={(e) => {
                                setSubscribedEmail(e.target.value);
                                setSubscriptionError({});
                            }}
                            required
                            />
                            { subscriptionMutate.isPending 
                            ? <p>Suscribirme</p>
                            : <button type="submit">Suscribirme</button>
                            }
                            
                        </div>
                        {subscriptionError.email && <p>{subscriptionError.email}</p>}
                    </form>
                </div>
            </section>
            <section className={style.by}>
                <p>Desarrollado por<a href="https://github.com/JoseDuarte99" target="_blank">{GitHubSvg} Jose Duarte</a></p>
                <span>© Todos los derechos reservados</span> 
            </section>
        </footer>
    )
}

export default Footer

const GitHubSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 92" fill="black">
<path d="m46.1 0c-25.5 0-46.1 20.6-46.1 46.1 0 20.4 13.2 37.7 31.5 43.8 2.3.4 3.2-1 3.2-2.2 0-1.1-.1-4.7-.1-8.6-11.6 2.1-14.6-2.8-15.5-5.4-.5-1.3-2.8-5.4-4.7-6.5-1.6-.9-3.9-3-.1-3.1 3.6-.1 6.2 3.3 7.1 4.7 4.2 7 10.8 5 13.4 3.8.4-3 1.6-5 2.9-6.2-10.3-1.2-21-5.1-21-22.8 0-5 1.8-9.2 4.7-12.4-.5-1.2-2.1-5.9.5-12.2 0 0 3.9-1.2 12.7 4.7 3.7-1 7.6-1.6 11.5-1.6s7.8.5 11.5 1.6c8.8-6 12.7-4.7 12.7-4.7 2.5 6.3.9 11.1.5 12.2 2.9 3.2 4.7 7.3 4.7 12.4 0 17.7-10.8 21.6-21.1 22.8 1.7 1.4 3.1 4.2 3.1 8.5 0 6.2-.1 11.1-.1 12.7 0 1.2.9 2.7 3.2 2.2 18.2-6.1 31.4-23.4 31.4-43.8.3-25.4-20.4-46-45.9-46z"></path>
</svg>

const InstagramSvg = <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M2 6C2 3.79086 3.79086 2 6 2H18C20.2091 2 22 3.79086 22 6V18C22 20.2091 20.2091 22 18 22H6C3.79086 22 2 20.2091 2 18V6ZM6 4C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6ZM12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9ZM7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12ZM17.5 8C18.3284 8 19 7.32843 19 6.5C19 5.67157 18.3284 5 17.5 5C16.6716 5 16 5.67157 16 6.5C16 7.32843 16.6716 8 17.5 8Z" fill="#ffffff"></path> </g></svg>

const FacebookSvg = <svg fill="#ffffff" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12 2.03998C6.5 2.03998 2 6.52998 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.84998C10.44 7.33998 11.93 5.95998 14.22 5.95998C15.31 5.95998 16.45 6.14998 16.45 6.14998V8.61998H15.19C13.95 8.61998 13.56 9.38998 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C15.9164 21.5878 18.0622 20.3855 19.6099 18.57C21.1576 16.7546 22.0054 14.4456 22 12.06C22 6.52998 17.5 2.03998 12 2.03998Z"></path> </g></svg>

const WhatsappSvg = <svg viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#ffffff" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>whatsapp [#ffffff]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-300.000000, -7599.000000)" fill="#ffffff"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M259.821,7453.12124 C259.58,7453.80344 258.622,7454.36761 257.858,7454.53266 C257.335,7454.64369 256.653,7454.73172 254.355,7453.77943 C251.774,7452.71011 248.19,7448.90097 248.19,7446.36621 C248.19,7445.07582 248.934,7443.57337 250.235,7443.57337 C250.861,7443.57337 250.999,7443.58538 251.205,7444.07952 C251.446,7444.6617 252.034,7446.09613 252.104,7446.24317 C252.393,7446.84635 251.81,7447.19946 251.387,7447.72462 C251.252,7447.88266 251.099,7448.05372 251.27,7448.3478 C251.44,7448.63589 252.028,7449.59418 252.892,7450.36341 C254.008,7451.35771 254.913,7451.6748 255.237,7451.80984 C255.478,7451.90987 255.766,7451.88687 255.942,7451.69881 C256.165,7451.45774 256.442,7451.05762 256.724,7450.6635 C256.923,7450.38141 257.176,7450.3464 257.441,7450.44643 C257.62,7450.50845 259.895,7451.56477 259.991,7451.73382 C260.062,7451.85686 260.062,7452.43903 259.821,7453.12124 M254.002,7439 L253.997,7439 L253.997,7439 C248.484,7439 244,7443.48535 244,7449 C244,7451.18666 244.705,7453.21526 245.904,7454.86076 L244.658,7458.57687 L248.501,7457.3485 C250.082,7458.39482 251.969,7459 254.002,7459 C259.515,7459 264,7454.51465 264,7449 C264,7443.48535 259.515,7439 254.002,7439" id="whatsapp-[#ffffff]"> </path> </g> </g> </g> </g></svg>