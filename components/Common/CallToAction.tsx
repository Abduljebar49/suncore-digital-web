import Link from "next/link";

const CallToAction = ({
  label,
  action
}: {
  label: string;
  action: string;
}) => {
  return (
    <>
      <Link
        href={action}
        className="rounded-3xl bg-primary md:px-8 px-4 py-4 text-xl font-black text-white duration-300 ease-in-out hover:bg-light-blue"
      >{label}</Link>
    </>
  )
}

export default CallToAction;