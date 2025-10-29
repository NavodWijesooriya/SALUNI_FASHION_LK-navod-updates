import {NextResponse} from 'next/server';
import crypto from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
// create the constant variables that needs to this function (In the Production Needs to Use Environment Variables)
const mId = '62af03a705dfc6bd674cac2df6695436';
const apiKey = 'zxdWg1cmzDqCCThIPs4mV0hHdFwW6WvT';
const responseUrl = 'https://salunifashion.lk/api/koko-callback';
const cancelUrl = 'https://salunifashion.lk/payment/koko-payment-failed';
const returnUrl = 'https://salunifashion.lk/payment/koko-payment-success';
const userID = 'SAFA1-ADMIN'
const password = 'Saluna@876'


// const privateKey = `-----BEGIN RSA PRIVATE KEY-----
// MIICXAIBAAKBgQCnAPcpmvA3Iipb7Fn+eAmO/P4Xv8y+PVm8FrDhqOSeMqaUQmzf
// iZ6xw+ejCmye46MMW5SaA03Hnm0WGDXqYhMR0TiWUgXRCeQImxSq+wXwd+0ufxW+
// ANnvH9l/mxcPwlGr2BKJTUJy2NQt8FZ9R6NSfIlKzdyGStvzF3j0KdBnjQIDAQAB
// AoGAVMjwsnaurc7yomiD5+UZNTbL6VK+p3aOMCd09ZvBNW+RkoOGspYzsxw6ZVPN
// gX0gMg3si6RRwJ5101nHRY81DmysZ90kgJsknqxUuwKGU6k2Wk18JqJBLGLXilwR
// Z5/NjdgohoZDrJbbr029LNLZ06pvpdXtvVRM9A1XZVzEnAECQQDQ02Wg7nGFvS4M
// yRWMHNARLto19W/Q+BlCsWRCDYO5zns9BtaqzZ3CyOAaXObDs6ZWpCEY+3e84u3X
// pvBpdOGtAkEAzLr15YBG9Y3hQgErwIUd0dSlYiDzaIM9DszIh+lzCIi/bUM6nXQi
// IZ0zDJmLjwa0bMduO+ZDiUbxuCFlxhEZYQJAdpTEbhlYr4gYwTvil3i5EjjXwrJH
// t5NazMts0jFYbsd4pdPfTIiMIFLvJylABTtbpnF3Nfd+K+10//OVK10q1QJBAMLU
// qW3exaipfNTziE+OXvJxC3J3KS0st85909iDsZVNjd7NO9rbyh9zGkHDXayfFNTw
// dVdLqrnZae9w2QnE/AECQF+cRPcQMA1wbmOBCyn/C1YAMji71DtplJF9fFOxlp9P
// XdzBrBj9flrwjasEs3WKrepvZ9A0GT5HaG15ULd2/rc=
// -----END RSA PRIVATE KEY-----`;

// const publicKey = `-----BEGIN PUBLIC KEY-----
// MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDwDt4Q9B+MEAcxP8pPeTYGh22
// lvCOxxKEwDuJPAvTtYpfiqU1Ip//njnMgWIpFcpIcqabALPrkHW8eD37SBzQ6R5l
// fr01xf7lBG3bGqNXZkdXb0txnoXSmPya+B4oGqZc+KWNrKTntY3sNKD6k4tdOeoX
// 83rxb/gnZR5v7WP7WQIDAQAB
// -----END PUBLIC KEY-----`;


export async function POST(req: Request) {
    try {
// Then Get the Data From Request Body Of The Api Post Req We sent here
        const apiData = await req.json();
        console.log('Received API Data:', apiData);
// After that we create our data set with incoming data and file constants

        const totalData = {
            _mId: mId,
            api_key: apiKey,
            _returnUrl: returnUrl,
            _cancelUrl: cancelUrl,
            _responseUrl: responseUrl,
            ...apiData,
        };
// After that using that data we need to set up our concatenated string to create dataString for signature creation functions

        const createDataString = (data: any) => {
            return (
                data._mId +
                data._amount +
                data._currency +
                data._pluginName +
                data._pluginVersion +
                data._returnUrl +
                data._cancelUrl +
                data.orderId +
                data._reference +
                data._firstName +
                data._lastName +
                data._email +
                data._description +
                data.api_key +
                data._responseUrl
            );
        };
// then  call the function and created the data string
        const dataString = createDataString(totalData);
        console.log("Created DataString:", dataString);

// After that Created Data String we need to convert in to bytes to create signature
        const bytesData = Buffer.from(dataString, 'utf-8');
        console.log("Converted BYTECODE:", bytesData);


// Set the Path for the private and public keys
        const publicKeyPath = path.resolve('public/keys/public-key.pem');
        const privateKeyPath = path.resolve('public/keys/private-key.pem');
// then with the paths ge the reference for keyfiles
        const privateKeys = fs.readFileSync(privateKeyPath, 'utf8');
        const publicKeys = fs.readFileSync(publicKeyPath, 'utf8');
// Created the sign object  then sign the bytecode and encoded with privateKey and base64
        const sign = crypto.createSign('sha256');
        sign.update(bytesData);
        sign.end();
        const signature = sign.sign(privateKeys, 'base64');  // Signature encoded in Base64
        console.log("Generated Signature (Base64):", signature);
// check the signature if really works or not
        const isVerified = crypto.verify(
            'sha256',                 // The hashing algorithm used for signing
            bytesData,                // The original data that was signed
            publicKeys,                // The public key to verify the signature
            Buffer.from(signature, 'base64')  // Convert the Base64 encoded signature back to bytes
        );


        console.log('Signature verification result:', isVerified);
        console.log('Public Key:', publicKeys);
        console.log('Private Key:', privateKeys);

// Then We need to implement the post req
        const paymentFormData = {
            _mId: mId,
            api_key: apiKey,
            _returnUrl: returnUrl,
            _cancelUrl: cancelUrl,
            _responseUrl: responseUrl,
            _amount: apiData._amount,
            _currency: apiData._currency,
            _reference: apiData._reference,
            _orderId: apiData.orderId,
            _pluginName: 'customapi',
            _pluginVersion: '1.0.1',
            _description: apiData._description,
            _firstName: apiData._firstName,
            _lastName: apiData._lastName,
            _email: apiData._email,
            dataString,
            signature: signature,
        };
// This is the Post Url

        const url = 'https://prodapi.paykoko.com/api/merchants/orderCreate';

// After that we need to concatenate username and password for pass to the header

        const createUserPassword = (userID: any, password: any) => {
            return (
                userID +
                password

            )
        }

        const userHeader = createUserPassword(userID, password);

        console.log("header user data", userHeader)

// Now we have to encode our userdata

        const encoded = Buffer.from(userHeader).toString('base64');

        console.log("encoded:", encoded);
// Now we add our user data to headers of the post req
        const headers = {
            'Authorization': `Basic ${encoded}`, // Use backticks for template literal
            'Content-Type': 'application/x-www-form-urlencoded',
        };


        console.log("headers", headers)

        console.log(paymentFormData);
// After that we create a post req using fetch
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                ...headers,
                'Content-Type': 'application/x-www-form-urlencoded', // Ensure consistent format
            },
            body: new URLSearchParams(paymentFormData).toString(), // Convert JSON to x-www-form-urlencoded
        });
// then check the response and log the response
        if (response.ok) {
            // Handle success (e.g., show success message or redirect)
            console.log("Payment data sent successfully.", response);
        } else {
            // Handle error (e.g., show an error message)
            const responseBody = await response.text();
            console.error("Server Response:", responseBody);

            console.error("Error in payment request:", response);
        }

// Return verification result
        return NextResponse.json(response.url);

    } catch (err) {
        console.error('Error creating or verifying signature:', err);
        return NextResponse.json({success: false, error: err.message});
    }
}
