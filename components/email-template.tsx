import * as React from "react";

interface EmailTemplateProps {
    firstName: string;
    lastName: string;
    country?: string;
    email: string;
    phoneNumber?: string;
    message: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> =
    ({
     firstName,
     lastName,
     country,
      email,
      phoneNumber,
       message,
     }) => (
    <div
        style={{
            fontFamily: "'Arial', sans-serif",
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "8px",
            color: "#333",
        }}
    >
        <div
            style={{
                maxWidth: "600px",
                margin: "0 auto",
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
        >
            <header
                style={{
                    backgroundColor: "#4f46e5",
                    color: "#ffffff",
                    textAlign: "center",
                    padding: "20px",
                }}
            >
                <h1 style={{margin: 0, fontSize: "24px"}}>
                    New Contact Submission
                </h1>
            </header>

            <main style={{padding: "20px"}}>
                <p style={{fontSize: "18px", marginBottom: "10px"}}>
                    <strong>Hello,</strong>
                </p>
                <p style={{fontSize: "16px", marginBottom: "10px"}}>
                    You have received a new message from your contact form. Below are the details:
                </p>

                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        marginTop: "20px",
                    }}
                >
                    <tbody>
                    <tr>
                        <td
                            style={{
                                padding: "8px",
                                borderBottom: "1px solid #ddd",
                                fontWeight: "bold",
                                width: "30%",
                            }}
                        >
                            Name:
                        </td>
                        <td
                            style={{
                                padding: "8px",
                                borderBottom: "1px solid #ddd",
                            }}
                        >
                            {firstName} {lastName}
                        </td>
                    </tr>
                    {country && (
                        <tr>
                            <td
                                style={{
                                    padding: "8px",
                                    borderBottom: "1px solid #ddd",
                                    fontWeight: "bold",
                                }}
                            >
                                Company:
                            </td>
                            <td
                                style={{
                                    padding: "8px",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                {country}
                            </td>
                        </tr>
                    )}
                    <tr>
                        <td
                            style={{
                                padding: "8px",
                                borderBottom: "1px solid #ddd",
                                fontWeight: "bold",
                            }}
                        >
                            Email:
                        </td>
                        <td
                            style={{
                                padding: "8px",
                                borderBottom: "1px solid #ddd",
                            }}
                        >
                            {email}
                        </td>
                    </tr>
                    {phoneNumber && (
                        <tr>
                            <td
                                style={{
                                    padding: "8px",
                                    borderBottom: "1px solid #ddd",
                                    fontWeight: "bold",
                                }}
                            >
                                Phone Number:
                            </td>
                            <td
                                style={{
                                    padding: "8px",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                {phoneNumber}
                            </td>
                        </tr>
                    )}
                    <tr>
                        <td
                            style={{
                                padding: "8px",
                                borderBottom: "1px solid #ddd",
                                fontWeight: "bold",
                            }}
                        >
                            Message:
                        </td>
                        <td
                            style={{
                                padding: "8px",
                                borderBottom: "1px solid #ddd",
                            }}
                        >
                            {message}
                        </td>
                    </tr>
                    </tbody>
                </table>
            </main>

            <footer
                style={{
                    backgroundColor: "#f1f5f9",
                    textAlign: "center",
                    padding: "10px",
                    fontSize: "14px",
                    color: "#666",
                }}
            >
                <p style={{margin: 0}}>
                    © {new Date().getFullYear()} Your Company Name. All rights
                    reserved.
                </p>
            </footer>
        </div>
    </div>
);
