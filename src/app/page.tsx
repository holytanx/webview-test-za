import Button from "./components/Button";

export default function Home() {
  return (
    <div className="flex flex-col gap-[24px] py-[16px] h-screen justify-center">
      <Button label="Payment" />
      <Button label="Permission" />
    </div>
  );
}
