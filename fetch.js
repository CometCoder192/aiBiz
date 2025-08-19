const axios = require('axios');

(async () => {
  const url = 'https://api.worqhat.com/flows/trigger/f13c9e54-2827-48d6-874e-3d0146d5b33c';
  const apiKey = 'wh_meh762pv9VIGUZzhj5cXZLQZ2Va2ftGZZhM4w853m30';
  const payload = {
    "bussiness idea": "value1"
  };

  const res = await axios.post(url, payload, {
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json'
    }
  });
  console.log(res.data);
})().catch(console.error);