import { useReducer, useState } from "react";
import { Tittle, User, Button, Year  } from "../RegForm/regForm";


const initialState = { name: "", lastName: "", birthYear: "" };

function reducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_LASTNAME":
      return { ...state, lastName: action.payload };
    case "SET_YEAR":
      return { ...state, birthYear: action.payload };
    default:
      return state;
  }
}

const UserProfileComponent = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [inputs, setInputs] = useState({
    name: "",
    lastName: "",
    birthYear: "",
  });

  return (
    < div >
      <Tittle>Registration Form</Tittle>

      <input
        placeholder="Ім'я"
        value={inputs.name}
        onChange={(e) => setInputs({ ...inputs, name: e.target.value })}
      />
      <Button  primary="white"
        onClick={() => dispatch({ type: "SET_NAME", payload: inputs.name })}
      >
        Name
      </Button>
      <br />

      <input
        placeholder="Прізвище"
        value={inputs.lastName}
        onChange={(e) => setInputs({ ...inputs, lastName: e.target.value })}
      />
      <Button primary="white"
        onClick={() =>
          dispatch({ type: "SET_LASTNAME", payload: inputs.lastName })
        }
      >
        LastName
      </Button>
      <br />

      <input
        placeholder="Рік"
        value={inputs.birthYear}
        onChange={(e) => setInputs({ ...inputs, birthYear: e.target.value })}
      />
      <Button  primary="white"
        onClick={() =>
          dispatch({ type: "SET_YEAR", payload: inputs.birthYear })
        }
      >
        BirthYear
      </Button>

      <div style={{ marginTop: "15px", borderTop: "1px dashed #aaa" }}>
        <User>
          Hello {state.name} {state.lastName}
        </User>
        <Year>BirthYear: {state.birthYear}</Year>
      </div>
    </div>
  );
};

export default UserProfileComponent;
