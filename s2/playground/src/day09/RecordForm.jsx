import { CATEGORIES } from "../App";

function RecordForm({form, setForm, handleSubmit}){

    function handleChange(e){
    const {name, value} = e.target;
    setForm((prev)=> ({...prev, [name]: value}));
  }
    return (
        <div>
            <form onSubmit={handleSubmit}>
            <select 
            name="kind"
            value={form.kind}
            onChange={handleChange}
            >
            <option value="지출">
                지출
            </option>
            <option value="수입">
                수입
            </option>
            </select>
            
            <select
            name="category"
            value={form.category}
            onChange={handleChange}
            >
            {CATEGORIES.map((e) =>(
                <option key={e}>
                {e}
                </option>
            ))}
            </select>

            <input 
            name="memo"
            value={form.memo}
            onChange={handleChange}
            placeholder="내용"
            />

            <input 
            name="amount"
            value={form.amount}
            type="number"
            onChange={handleChange}
            placeholder="금액"
            />
            <button type="submit">기록</button>
        </form>
        </div>
    );
}

export default RecordForm;