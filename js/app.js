const { createApp } = Vue;

createApp({

    data() {
        return {
            nombre: "QR",
            codigo: "",
            urlCompleta: "",
            qrGenerado: false
        };
    },

    methods: {

        generarQR() {

            // Validación
            if (!this.codigo || this.codigo.trim() === "") {
                Swal.fire({
                    icon: "warning",
                    title: "Campo requerido",
                    text: "Ingresa un código, url, matricula válida."
                });
                return;
            }

            this.urlCompleta = this.codigo.trim();

            const canvas = document.getElementById("qrCanvas");

            // Asegurar tamaño fijo del canvas
            canvas.width = 250;
            canvas.height = 250;

            const ctx = canvas.getContext("2d");
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Generar QR correctamente
            QRCode.toCanvas(
                canvas,
                this.urlCompleta,
                {
                    width: 250,
                    margin: 2
                },
                (error) => {

                    if (error) {
                        console.error(error);
                        Swal.fire({
                            icon: "error",
                            title: "Error al generar QR"
                        });
                        return;
                    }

                    this.qrGenerado = true;

                    Swal.fire({
                        icon: "success",
                        title: "QR generado correctamente",
                        timer: 1200,
                        showConfirmButton: false
                    });

                }
            );
        },

        descargarJPG() {

            if (!this.qrGenerado) return;

            const canvas = document.getElementById("qrCanvas");

            // Crear fondo blanco para JPG
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = canvas.width;
            tempCanvas.height = canvas.height;

            const ctx = tempCanvas.getContext("2d");

            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
            ctx.drawImage(canvas, 0, 0);

            const link = document.createElement("a");
            link.download = this.nombre + ".jpg";
            link.href = tempCanvas.toDataURL("image/jpeg", 1.0);

            link.click();
        },

        limpiar() {

            this.codigo = "";
            this.urlCompleta = "";
            this.qrGenerado = false;

            const canvas = document.getElementById("qrCanvas");
            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

    }

}).mount("#app");
