import { EmailTemplate } from '@components/email-template';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req:any) {
    const requestedData = await req.json();

    try {
        const { data, error } = await resend.emails.send({
            from: 'customer portal <noreply@salunifashion.lk>', // Use a verified custom domain email
            to: 'salunifashion123@gmail.com',
            subject: 'Customer Inquiry',
            react: EmailTemplate({ firstName: requestedData.firstName , lastName: requestedData.lastName, country: requestedData.company, email: requestedData.email, phoneNumber: requestedData.phoneNumber, message: requestedData.message }),
        });

        if (error) {
            return Response.json({ error }, { status: 500 });
        }

        return Response.json(data);
    } catch (error) {
        return Response.json({ error }, { status: 500 });
    }
}
