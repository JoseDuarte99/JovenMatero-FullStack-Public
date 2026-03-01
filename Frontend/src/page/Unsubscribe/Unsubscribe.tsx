// Import Style
import style from "./Unsubscribe.module.css"

// Import React
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";


// Import Contexts
// Import Components
// Import Types
// Import Others
import { unsubscribeService } from "../../api/services";



function Unsubscribe() {


    const token = new URLSearchParams(location.search).get("token");
    const navigate = useNavigate();

    const unsubscribeMutation = useMutation({
      mutationKey: ["confirm-subscription", token],
      mutationFn: () => unsubscribeService(token!),
      onMutate: () => {
              const id = toast.loading("Cancelando suscripción..."); 
              return { toastId: id }; 
          },
          onSuccess: (_data, _variables, context) => {
              toast.dismiss(context.toastId);
              toast.success("Suscripción cancelada!");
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
        <div className={style.unsubscribe}>
            <h3>HASTA LUEGO!</h3>
            <p>Esperamos que vuelvas pronto</p>
            {SvgUnsubcribe}
            <img src="/images//Unsubscribe.png" alt="Gaucho viendo al horizonte." />
            <button onClick={() => unsubscribeMutation.mutate()}>Cancelar Subscripción</button>
            {!token 
            ? <>
              <p className={style.subError}>Token no encontrado</p>
            </>
            : unsubscribeMutation.isPending 
              ? <p className={style.subLoading}>Cancelando suscripción...</p>
              : unsubscribeMutation.isError && <p className={style.subError}>Token inválido o expirado</p> 
            }
            { unsubscribeMutation.isSuccess && <p className={style.subLoading}>Suscripción cancelada con éxito.</p> }
        </div>
    )
}

export default Unsubscribe


const SvgUnsubcribe = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="#dfdfdf"
    viewBox="0 0 32 32"
  >
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
      <path d="M29 16V9c0-1-1-2-2-2H5C4 7 3 8 3 9v14c0 1 1 2 2 2h11" />
      <path d="m3 9 11.862 8.212a2 2 0 0 0 2.276 0L29 9" />
      <circle cx={24} cy={23} r={5} />
      <path d="m21 26 6-6" />
    </g>
  </svg>
)