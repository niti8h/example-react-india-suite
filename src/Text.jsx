import { useReactIndiaSuite } from "react-india-suite"


export default function Text() {
    // 1. Call the hook at the top level
    const { getBranchFromIFSC } = useReactIndiaSuite();

    const handleCheck = async () => {
        // 2. Use the function inside your logic
        const data = await getBranchFromIFSC("SBIN0001234");
        console.log(data);
    };

    return (
        <button onClick={handleCheck}>Check Bank</button>
    );
}