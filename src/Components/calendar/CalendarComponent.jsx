import { useState } from "react";
import DatePicker, { Calendar, DateObject } from "react-multi-date-picker";

export default function Example() {
  const [values, setValues] = useState([]);

  return <Calendar value={values} onChange={setValues} multiple range />;
}
