export async function getAccessToken() {
    const response = await fetch("http://4.224.186.213/evaluation-service/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        "email": "23pa1a4553@vishnu.edu.in",
        "name": "kambala kusuma saisri",
        "rollNo": "23pa1a4553",
        "accessCode": "ahXjvp",
        "clientID": "01cd6cb4-561b-4932-8ad2-5670457b526f",
        "clientSecret": "ndnkdbsCrsbwtCsh"
      })
    });
  
    const data = await response.json();
    console.log("Auth response:", data); // 👈 check what comes back
    return data.access_token;
  }