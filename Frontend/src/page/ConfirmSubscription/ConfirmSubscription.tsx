// Import Style
import style from "./ConfirmSubscription.module.css"

// Import React
import { useLocation, useNavigate} from "react-router";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

// Import Contexts
// Import Components
// Import Types

// Import Others
import { confirmSubscription } from "../../api/services";


function ConfirmSubscription() {

  const location = useLocation();
  const token = new URLSearchParams(location.search).get("token");
  const navigate = useNavigate();

  const confirmSubscriptionMutation = useMutation({
    mutationKey: ["confirm-subscription", token],
    mutationFn: () => confirmSubscription(token!),
    onMutate: () => {
            const id = toast.loading("Confirmando suscripción..."); 
            return { toastId: id }; 
        },
        onSuccess: (_data, _variables, context) => {
            toast.dismiss(context.toastId);
            toast.success("Suscripción exitosa!");
            setTimeout(() => {
              navigate("/home")
            }, 3000)
        },
        onError: (error, _variables, context) => {
            toast.dismiss(context!.toastId);
            toast.error(error.message);
        },
  });


    return (
        <div className={style.confirmSub}>
              <h3>BIENVENIDO!</h3>
              <p>Nos emociona que quieras recibir las ultimas novedades</p>
              {SvgSubscribe}
            <img src="/images/Newsletter.png" alt="Gaucho viendo las ultimas novedades y ofertas." />
            <button onClick={() => confirmSubscriptionMutation.mutate()}>Confirmar Subscripción</button>
            {!token 
            ? <p className={style.subError}>Token no encontrado</p>
            : confirmSubscriptionMutation.isPending 
              ? <p className={style.subLoading}>Confirmando suscripción...</p>
              : confirmSubscriptionMutation.isError && <p className={style.subError}>Token inválido o expirado</p> }
            { confirmSubscriptionMutation.isSuccess && <p className={style.subLoading}>Bienvenido!</p> }

        </div>
    )
}

export default ConfirmSubscription


const SvgSubscribe = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    fill="#dfdfdf"
    stroke="#dfdfdf"
    viewBox="0 0 166.781 166.781"
  >
    <path d="m163.451 70.046-32.35-20.847c-.253-.161-.532-.222-.804-.312v-7.19a3.473 3.473 0 0 0-3.475-3.475H113.92L86.97 21.378a3.47 3.47 0 0 0-3.685 0l-26.95 16.844H39.958a3.473 3.473 0 0 0-3.475 3.475v7.188c-.272.09-.552.152-.804.314L3.329 70.046a3.482 3.482 0 0 0-1.592 2.921v90.339a3.473 3.473 0 0 0 3.475 3.475h156.356a3.473 3.473 0 0 0 3.475-3.475V72.968c0-1.181-.601-2.28-1.592-2.922zM85.128 28.423l15.681 9.799H69.447l15.681-9.799zM43.433 45.171h79.915v78.178c0 .01.006.018.006.029l-11.754 7.137-28.284-15.427a3.483 3.483 0 0 0-3.386.034l-25.81 14.749-10.692-6.492c0-.01.006-.018.006-.028l-.001-78.18zM8.687 74.861l27.796-17.91v62.212L8.687 102.285V74.861zm0 35.551 38.537 23.397-38.537 22.022v-45.419zm7.002 49.421 66.005-37.715 69.145 37.715H15.689zm142.405-3.959L118.65 134.36l39.444-23.949v45.463zm0-53.589-27.797 16.877V56.951l27.797 17.911v27.423z" />
    <path d="M57.331 79.917h41.695a3.473 3.473 0 0 0 3.475-3.475V55.595a3.473 3.473 0 0 0-3.475-3.475H57.331a3.473 3.473 0 0 0-3.475 3.475v20.847a3.473 3.473 0 0 0 3.475 3.475zm3.474-20.848h34.746v13.898H60.805V59.069zM53.856 86.866h55.593v6.949H53.856zM53.856 100.765h55.593v6.949H53.856zM147.67 41.697c.889 0 1.778-.339 2.457-1.018l12.283-12.283a3.473 3.473 0 1 0-4.913-4.913l-12.283 12.283a3.473 3.473 0 0 0 2.456 5.931zM16.654 40.679a3.463 3.463 0 0 0 2.457 1.018 3.473 3.473 0 0 0 2.457-5.931L9.284 23.483a3.473 3.473 0 1 0-4.913 4.913l12.283 12.283zM118.584 24.076a3.474 3.474 0 0 0 4.516-1.938l6.949-17.373a3.475 3.475 0 0 0-6.453-2.579l-6.949 17.373a3.475 3.475 0 0 0 1.937 4.517zM47.155 22.139a3.472 3.472 0 0 0 4.516 1.937 3.475 3.475 0 0 0 1.937-4.516L46.659 2.187a3.475 3.475 0 0 0-6.453 2.579l6.949 17.373z" />
  </svg>
)
