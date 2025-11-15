const stepContent = [
  {
    no: 1,
    title: "Create Your SunCore Account",
    description: "To get started, you’ll need to create a secure account. This helps us tailor your experience and gives you full access to your investment dashboard.",
  },
  {
    no: 2,
    title: "Verify Your Identity (AML/KYC)",
    description: "As an investment-grade platform, we require identity verification through our automated AML/KYC process. This ensures a secure environment for all clients.",
  },
  {
    no: 3,
    title: "Review Your Custom Mining Bundle(s)",
    description: "Based on your profile and investment goals, SunCore will prepare a custom, pre-configured mining bundle(s) designed for optimal sustainability and performance.",
  },
  {
    no: 4,
    title: "Review & Sign Legal Agreement",
    description: "Based on your selections, we’ll prepare a secure, pre-filled contract outlining your service terms.",
  },
  {
    no: 5,
    title: "Complete Payment",
    description: "After signing, you’ll be redirected to our Stripe portal to complete your purchase. All transactions are secure and PCI compliant.",
  },
  {
    no: 6,
    title: "You’re In – Let’s Power Up",
    description: "Your investment will be active and recorded securely. Your Client Experience Liaison will reach out to ensure you can access your client dashboard and are ready to go.",
  },
]
const StepPurchase = () => {
  return (
    <section id="step" className="py-10">
      <div className="container">
        <div className="flex flex-col max-w-full md:mx-auto mb-10">
          <div className="flex flex-wrap -m-2 my-4">
            { stepContent.map((step, index) => (
            <div className="md:w-1/3 w-full p-4" key={index}>
              <div className="border border-primary rounded-xl p-10 h-full text-center cursor-pointer hover:bg-light-yellow">
                <h1 className="text-7xl font-light mb-10 text-light-blue">{step.no}</h1>
                <h2 className="text-4xl font-medium mb-4 text-gray-light font-caslon">{step.title}</h2>
                <p className="w-full text-base">{step.description}</p>
              </div>
            </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default StepPurchase;