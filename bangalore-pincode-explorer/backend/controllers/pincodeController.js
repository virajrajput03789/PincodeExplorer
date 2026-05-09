const axios = require('axios');

const getByPincode = async (pincode) => {
    try {
        const response = await axios.get(`http://www.postalpincode.in/api/pincode/${pincode}`);
        if (response.data && response.data.Status === "Success") {
            // Filter for Karnataka only
            return response.data.PostOffice.filter(po => po.State === "Karnataka");
        }
        return null;
    } catch (error) {
        console.error("Error fetching pincode:", error.message);
        throw error;
    }
};

const getByArea = async (areaname) => {
    try {
        const response = await axios.get(`http://www.postalpincode.in/api/postoffice/${areaname}`);
        if (response.data && response.data.Status === "Success") {
            // Filter for Karnataka only
            return response.data.PostOffice.filter(po => po.State === "Karnataka");
        }
        return null;
    } catch (error) {
        console.error("Error fetching area:", error.message);
        throw error;
    }
};

module.exports = {
    getByPincode,
    getByArea
};
