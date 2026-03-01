
// API URL ------------------------------------------------------------
const API_URL = import.meta.env.X_X_X_X;

// GET ALL POSTS SERVICE ------------------------------------------------------------

export const getAllPostsService = async () => {
    
    const response = await fetch(`${API_URL}/posts/`, {
        headers: {
            "Content-Type": "application/json" ,
        },
    });
    
    if (!response.ok) {
        throw { status: response.status, message: response.statusText };
    }
    
    return await response.json();
};



// SUBSCRIPTION SERVICE ------------------------------------------------------------

export const subscriptionService = async (email: string) => {
    try {
        const response = await fetch(`${API_URL}/subscribe/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
        });
        
        const data = await response.json();

        if (!response.ok) {
            throw data; 
        }
        
        return "Subscription Success";
    } catch  (error) {
        console.error("Subscription Error:", error);
        throw error;
    }
};

// CONFIRM-SUBSCRIPTION SERVICE ------------------------------------------------------------

export const confirmSubscription = async (token: string) => {
    const res = await fetch(
        `${API_URL}/confirm-subscription/?token=${token}`,
        {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        }
    );

    if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message || "Error al confirmar la suscripción");
    }

    return res.json();
};

// UNSUBSCRIBE SERVICE ------------------------------------------------------------

export const unsubscribeService = async (token: string) => {
    const res = await fetch(
        `${API_URL}/unsubscribe/?token=${token}`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );

    if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message || "Error al desuscribirte");
    }

    return res.json();
};
