import cors from "cors"; 

const corsOption = {
  origin: true,
  methods: ["GET", "POST", "PATCH", "DELETE"],
  optionSuccessStatus: 200,
};

const corsParser = cors(corsOption);

export default corsParser;