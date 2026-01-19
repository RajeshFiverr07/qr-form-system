import api from "./api"

export const downloadQr = async (formId)=> {
    const response = await api.get(`/forms/${formId}/qr`, {
        responseType: "blob"
    });

    const blob = new Blob([response.data], {
        type: "image/png"
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `form-${formId}-qr.png`;

    document.body.appendChild(link);
    link.click();
    link.remove();
};