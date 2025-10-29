export default function UnderConstruction() {
        return (
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    textAlign: "center",
                    backgroundImage: "url('/fashion-bg.jpg')", // Background Image
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backdropFilter: "blur(10px)", // Glassmorphism effect
                    color: "white",
                }}
            >
                {/* Transparent overlay */}
                <div
                    style={{
                        backgroundColor: "rgba(0, 0, 0, 0.6)", // Dark overlay for text visibility
                        padding: "40px",
                        borderRadius: "12px",
                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
                        animation: "fadeIn 1.5s ease-in-out",
                    }}
                >
                    <h1
                        style={{
                            fontSize: "2.5rem",
                            fontWeight: "bold",
                            textTransform: "uppercase",
                            letterSpacing: "2px",
                            textShadow: "2px 2px 10px rgba(255, 255, 255, 0.3)",
                        }}
                    >
                        🚧 Saluni Fashion is Evolving 🚧
                    </h1>
                    <p
                        style={{
                            fontSize: "1.2rem",
                            marginTop: "10px",
                            maxWidth: "600px",
                            lineHeight: "1.6",
                            opacity: 0.9,
                        }}
                    >
                        We’re making some exciting updates to bring you a better fashion experience.
                        Stay tuned & check back soon!
                    </p>
                </div>


                <style>
                    {`
                    @keyframes fadeIn {
                        0% { opacity: 0; transform: translateY(-10px); }
                        100% { opacity: 1; transform: translateY(0); }
                    }
                `}
                </style>
            </div>
        );
    }

