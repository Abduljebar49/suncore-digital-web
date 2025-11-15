'use client';
import { useState } from "react";
import FaqDialog from "../Dialog/faqDialog";
import ItemButtonFaq from "./itemButtonFaq";


const ItemFaq = ( { items } ) => {
  const [currentOpenId, setCurrentOpenId] = useState<number | null>(null);

  const openDialog = (id: number) => {
    setCurrentOpenId(id);
  };

  const closeDialog = () => {
    setCurrentOpenId(null);
  };

  return (
    <section id="item" className="py-1">
      <div className="container">
        {/* General */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">General</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question={items[1].question} id={1} openDialog={openDialog} />
                <FaqDialog 
                  isOpen={currentOpenId === 1} 
                  onClose={closeDialog} 
                  question={items[1].question}
                  answer={items[1].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question={items[2].question} id={2} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 2} 
                  onClose={closeDialog} 
                  question={items[2].question}
                  answer={items[2].answer} />
              </div>
            </div>
          </div>
        </div>
        {/* Mining Equipment & Technology */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">Mining Equipment & Technology</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="What kind of mining setup do I get?" id={3} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 3} 
                  onClose={closeDialog} 
                  question={items[3].question}
                  answer={items[3].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="How long will my mining equipment last?" id={4} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 4} 
                  onClose={closeDialog} 
                  question={items[4].question}
                  answer={items[4].answer} />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="Can I upgrade my miner without paying out-of-pocket?" id={5} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 5} 
                  onClose={closeDialog} 
                  question={items[5].question}
                  answer={items[5].answer} />
              </div>
            </div>
          </div>
        </div>
        {/* Costs, Earnings & Returns */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">Costs, Earnings & Returns</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="How much does a SunCore bundle cost?" id={6} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 6} 
                  onClose={closeDialog} 
                  question={items[6].question}
                  answer={items[6].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="What does the management fee include?" id={7} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 7} 
                  onClose={closeDialog} 
                  question={items[7].question}
                  answer={items[7].answer} />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="What kind can I expect to earn?" id={8} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 8} 
                  onClose={closeDialog} 
                  question={items[8].question}
                  answer={items[8].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="Where can I see projected returns?" id={9} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 9} 
                  onClose={closeDialog} 
                  question={items[9].question}
                  answer={items[9].answer} />
              </div>
            </div>
          </div>
        </div>
        {/* Getting Started */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">Getting Started</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="How long does it take to start mining?" id={10} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 10} 
                  onClose={closeDialog} 
                  question={items[10].question}
                  answer={items[10].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="What's included when I become a client?" id={11} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 11} 
                  onClose={closeDialog} 
                  question={items[11].question}
                  answer={items[11].answer} />
              </div>
            </div>
          </div>
        </div>
        {/* Security & Transparency */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">Security & Transparency</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="How do I know my earnings are accurate?" id={12} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 12} 
                  onClose={closeDialog} 
                  question={items[12].question}
                  answer={items[12].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="Are the earnings verified?" id={13} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 13} 
                  onClose={closeDialog} 
                  question={items[13].question}
                  answer={items[13].answer} />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="Can SunCore access my crypto wallet?" id={14} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 14} 
                  onClose={closeDialog} 
                  question={items[14].question}
                  answer={items[14].answer} />
              </div>
            </div>
          </div>
        </div>
        {/* Maintenance & Support */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">Maintenance & Support</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="What happens if my miner breaks or stops working?" id={15} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 15} 
                  onClose={closeDialog} 
                  question={items[15].question}
                  answer={items[15].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="Will I have someone to speak with if I have questions?" id={16} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 16} 
                  onClose={closeDialog} 
                  question={items[16].question}
                  answer={items[16].answer} />
              </div>
            </div>
          </div>
        </div>
        {/* Legal & Compliance */}
        <div className="py-4 max-w-full md:mx-auto mx-4 relative mb-5">
          <div className="flex-1 relative">
            <h2 className="text-5xl text-gray-light font-caslon mb-4">Legal & Compliance</h2>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="Is SunCore a regulated entity?" id={17} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 17} 
                  onClose={closeDialog} 
                  question={items[17].question}
                  answer={items[17].answer} />
              </div>
              <div className="flex-1 relative">
                <ItemButtonFaq question="What if I want to leave SunCore?" id={18} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 18} 
                  onClose={closeDialog} 
                  question={items[18].question}
                  answer={items[18].answer} />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-1">
              <div className="flex-1 relative">
                <ItemButtonFaq question="Where is SunCore headquartered?" id={19} openDialog={openDialog}  />
                <FaqDialog
                  isOpen={currentOpenId === 19} 
                  onClose={closeDialog} 
                  question={items[19].question}
                  answer={items[19].answer} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItemFaq;