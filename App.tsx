/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  ChevronDown, 
  ChevronUp, 
  Quote, 
  Users, 
  MessageSquare, 
  FileText, 
  Target,
  ExternalLink,
  Check,
  X,
  Loader2
} from 'lucide-react';

// --- Types ---
interface Review {
  name: string;
  job: string;
  course: string;
  content: string;
  image: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Data ---
const REVIEWS: Review[] = [
  {
    name: "김민수",
    job: "Product Manager",
    course: "PM 영어 부트캠프 4기",
    content: "PM English 전에는 글로벌 회사 지원 자체가 겁났어요. 6주 지나고 나서 실제로 면접을 봤어요. 완벽하진 않았지만, '아 나도 할 수 있겠다'는 느낌이 처음 생겼어요.",
    image: "https://picsum.photos/seed/user1/200/200"
  },
  {
    name: "이지혜",
    job: "Service Planner",
    course: "테크영어 생존 플레이북",
    content: "실무에서 바로 쓸 수 있는 PRD 작성법과 슬랙 커뮤니케이션 팁이 정말 유용했습니다. AI가 써준 글을 어떻게 다듬어야 하는지 배운 게 신의 한 수였어요.",
    image: "https://picsum.photos/seed/user2/200/200"
  },
  {
    name: "박준형",
    job: "Frontend Developer",
    course: "PM 영어 부트캠프 3기",
    content: "개발자로서 기획자와 소통할 때 쓰는 영어가 늘 고민이었는데, 실무 과제를 통해 감을 잡았습니다. 이제 해외 팀과의 협업이 두렵지 않아요.",
    image: "https://picsum.photos/seed/user3/200/200"
  },
  {
    name: "최윤아",
    job: "UX Designer",
    course: "PM 영어 부트캠프 5기",
    content: "피그마 코멘트 하나 다는 것도 망설여졌는데, 이제는 자신 있게 의견을 남깁니다. 1:1 피드백이 정말 꼼꼼해서 큰 도움이 됐어요.",
    image: "https://picsum.photos/seed/user4/200/200"
  },
  {
    name: "정훈",
    job: "Junior PM",
    course: "테크영어 생존 플레이북",
    content: "이론만 가르치는 게 아니라 진짜 필드에서 구르는 법을 알려줍니다. 아기사자님 경험이 녹아있는 커리큘럼이라 믿고 들을 수 있었어요.",
    image: "https://picsum.photos/seed/user5/200/200"
  },
  {
    name: "김지은",
    job: "Global PM",
    course: "PM 영어 부트캠프 4기",
    content: "영어로 미팅을 주도하는 게 꿈만 같았는데, 이제는 제 의견을 당당하게 말합니다. '겁이 줄었다'는 말이 딱 제 이야기예요.",
    image: "https://picsum.photos/seed/user6/200/200"
  },
  {
    name: "이현우",
    job: "Product Designer",
    course: "PM 영어 부트캠프 5기",
    content: "디자인 결과물을 영어로 설명하는 게 가장 힘들었는데, 이제는 논리적으로 설득하는 법을 알게 되었습니다. 실무 밀착형 피드백이 최고예요.",
    image: "https://picsum.photos/seed/user7/200/200"
  },
  {
    name: "박소연",
    job: "Strategy Manager",
    course: "테크영어 생존 플레이북",
    content: "글로벌 테크 기업의 일하는 방식을 엿볼 수 있어서 좋았습니다. 단순한 영어 공부가 아니라 커리어의 지평을 넓혀주는 수업이었어요.",
    image: "https://picsum.photos/seed/user8/200/200"
  },
  {
    name: "안재현",
    job: "Data Analyst",
    course: "PM 영어 부트캠프 3기",
    content: "데이터 분석 결과를 영어로 리포팅하는 과제가 정말 도움 됐습니다. 실제 업무 환경과 똑같은 시나리오 덕분에 실전 감각을 익혔어요.",
    image: "https://picsum.photos/seed/user9/200/200"
  },
  {
    name: "조민지",
    job: "Marketing PM",
    course: "PM 영어 부트캠프 4기",
    content: "해외 마케팅 캠페인을 기획하며 쓰는 영어의 뉘앙스를 정확히 배울 수 있었습니다. 이제는 원어민 동료와도 자신 있게 소통합니다.",
    image: "https://picsum.photos/seed/user10/200/200"
  },
  {
    name: "채승우",
    job: "Software Engineer",
    course: "테크영어 생존 플레이북",
    content: "코드 리뷰를 영어로 남기는 게 늘 부담이었는데, 이제는 명확하고 프로페셔널한 표현을 골라 쓸 수 있게 되었습니다.",
    image: "https://picsum.photos/seed/user11/200/200"
  },
  {
    name: "김태희",
    job: "Tech Lead",
    course: "PM 영어 부트캠프 5기",
    content: "리더로서 팀원들에게 영어로 가이드를 주는 법을 배웠습니다. 실무에서 바로 적용 가능한 템플릿들이 정말 유용했어요.",
    image: "https://picsum.photos/seed/user12/200/200"
  }
];

const FAQS: FAQItem[] = [
  {
    question: "테크 업계를 잘 몰라도 괜찮을까요?",
    answer: "PM, 개발, 디자인 같은 직무가 뭔지 정도는 알고 계시면 돼요. 그 수준도 아직이라면, 먼저 [해외취업 시작 전에 알았으면 좋았을 것들] 전자책으로 감을 잡고 오시는 걸 추천해요."
  },
  {
    question: "영어를 정말 못해도 괜찮을까요?",
    answer: "원어민 수준을 기대하지 않아요. '글로벌 환경에서 쓰는 영어가 이런 거구나'를 처음 접하는 분들이 대부분이에요."
  },
  {
    question: "영어 회화 연습은 있나요?",
    answer: "프리토킹이나 롤플레잉 중심 수업은 아니에요. 대신 PM이 실제로 쓰는 문서(PRD, 이메일, Slack 메시지)를 직접 영어로 작성하고, 아기사자 PM이 하나하나 피드백해요. 말하기보다 쓰기 중심이지만, 업무 영어의 핵심은 결국 정확하게 쓰는 것에서 시작해요."
  },
  {
    question: "수업은 영어로 진행되나요?",
    answer: "아니요, 수업 자체는 한국어로 진행돼요. 과제와 산출물을 영어로 작성하고, 그에 대한 피드백을 받는 구조예요."
  },
  {
    question: "테크영어 생존 플레이북 듣다가 PM 영어 부트캠프로 바꿀 수 있나요?",
    answer: "네, 플레이북 수강 후 PM 영어 부트캠프에 합류하시는 분도 있어요. 기초를 잡고 실전으로 넘어가는 자연스러운 경로예요. 다만, 차액을 지불하고 6주 기수가 끝나고 합류하실 수 있어요."
  },
  {
    question: "PM 영어 부트캠프는 5명이 다 차면 못 들어가나요?",
    answer: "네, 기수당 5명이에요. 마감되면 다음 기수를 기다려야 해요."
  },
  {
    question: "환불은 되나요?",
    answer: "PM 영어 부트캠프인 경우 코스 시작 전 100% 환불 가능해요. 테크영어 생존 플레이북인 경우, 한 번 구매하면 내용에 모두 접근할 수 있어 환불이 불가합니다."
  }
];

// --- Quiz Data ---
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Q1. 글로벌 회사에서 일하는 것에 대해 지금 어디쯤이에요?",
    options: [
      { label: "관심은 있는데 뭘 준비해야 하는지 감이 안 온다", value: 1 },
      { label: "방향은 잡혔고, 이력서나 포폴을 준비하기 시작했다", value: 2 },
      { label: "이미 지원 중이거나 곧 글로벌 환경에서 일하게 된다", value: 3 }
    ]
  },
  {
    id: 2,
    question: "Q2. 영어로 업무 문서를 작성해본 경험이 있나요?",
    options: [
      { label: "거의 없다. 번역기에 의존한다", value: 1 },
      { label: "간단한 이메일이나 메시지는 가능하다", value: 2 },
      { label: "PRD나 기획서를 영어로 작성해본 적이 있다", value: 3 }
    ]
  },
  {
    id: 3,
    question: "Q3. 글로벌 협업 툴(Slack, Figma 등) 사용이 익숙한가요?",
    options: [
      { label: "처음 들어보거나 거의 써본 적 없다", value: 1 },
      { label: "기본적인 기능은 사용할 줄 안다", value: 2 },
      { label: "매일 업무에서 능숙하게 사용한다", value: 3 }
    ]
  },
  {
    id: 4,
    question: "Q4. 영어 면접을 준비해본 적이 있나요?",
    options: [
      { label: "전혀 없다. 생각만 해도 막막하다", value: 1 },
      { label: "스크립트를 써보거나 연습 중이다", value: 2 },
      { label: "실제로 면접을 본 경험이 있다", value: 3 }
    ]
  },
  {
    id: 5,
    question: "Q5. 글로벌 팀과의 미팅에서 내 의견을 낼 수 있나요?",
    options: [
      { label: "듣는 것도 벅차다", value: 1 },
      { label: "준비된 내용은 말할 수 있지만 돌발 질문은 어렵다", value: 2 },
      { label: "자유롭게 토론하고 설득할 수 있다", value: 3 }
    ]
  },
  {
    id: 6,
    question: "Q6. 글로벌 테크 업계의 업무 문화에 대해 얼마나 알고 있나요?",
    options: [
      { label: "잘 모른다. 한국 회사와 비슷할 것 같다", value: 1 },
      { label: "어느 정도 알고 있지만 실무 적용은 어렵다", value: 2 },
      { label: "매우 잘 알고 있으며 이미 적응되어 있다", value: 3 }
    ]
  },
  {
    id: 7,
    question: "Q7. 하루에 영어 공부나 커리어 준비에 투자할 수 있는 시간은?",
    options: [
      { label: "30분 미만", value: 1 },
      { label: "1시간 내외", value: 2 },
      { label: "2시간 이상", value: 3 }
    ]
  }
];

// --- Components ---

const QuizModal = ({ onClose }: { onClose: () => void }) => {
  const [step, setStep] = useState<'intro' | 'questions' | 'form' | 'loading' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [formData, setFormData] = useState({ name: '', email: '', consent: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalScore = answers.reduce((a, b) => a + b, 0);
  
  const getResultType = () => {
    if (totalScore <= 11) return 'A';
    if (totalScore <= 16) return 'B';
    return 'C';
  };

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep('form');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStep('loading');

    const resultType = getResultType();
    const payload = {
      timestamp: new Date().toISOString(),
      name: formData.name,
      email: formData.email,
      consent: formData.consent ? 'Yes' : 'No',
      score: totalScore,
      resultType: `Type ${resultType}`,
      answers: answers.join(', ')
    };

    try {
      // Google Apps Script submission
      await fetch('https://script.google.com/macros/s/AKfycbxxQJWMKFq9D-VmlxJLFCA1NGHHIbZpLtqs_p1Mon_yb7GX1rmjKtzGCANyzKGg9_f-cg/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setStep('result');
    } catch (error) {
      console.error('Submission error:', error);
      setStep('result'); // Proceed to result even if submission fails for UX
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-xl bg-white rounded-[32px] shadow-2xl overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
        >
          <X className="w-6 h-6 text-slate-400" />
        </button>

        <div className="p-8 md:p-12">
          {step === 'intro' && (
            <div className="text-center">
              <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-brand" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">나는 글로벌 커리어로 진출할 준비가 얼마나 되었을까?</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                7개의 질문을 통해 현재 나의 상태를 진단하고,<br />
                가장 필요한 학습 경로를 추천해 드릴게요.
              </p>
              <button 
                onClick={() => setStep('questions')}
                className="w-full bg-brand text-white py-4 rounded-2xl text-lg font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-brand/20"
              >
                테스트 시작하기
              </button>
            </div>
          )}

          {step === 'questions' && (
            <div>
              <div className="mb-8">
                <div className="flex justify-between text-sm font-bold text-slate-400 mb-2">
                  <span>질문 {currentQuestion + 1} / {QUIZ_QUESTIONS.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                    className="h-full bg-brand"
                  />
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-8 leading-tight">
                {QUIZ_QUESTIONS[currentQuestion].question}
              </h3>

              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentQuestion].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(option.value)}
                    className="w-full p-5 text-left border-2 border-slate-100 rounded-2xl hover:border-brand hover:bg-brand/5 transition-all group"
                  >
                    <span className="text-lg font-medium text-slate-700 group-hover:text-brand">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'form' && (
            <form onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold mb-2">진단 결과를 준비 중입니다!</h2>
              <p className="text-slate-500 mb-8">결과를 확인하기 위해 정보를 입력해주세요.</p>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">이름</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="성함을 입력해주세요"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">이메일</label>
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="결과를 받으실 이메일을 입력해주세요"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
                  />
                </div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-1 relative">
                    <input 
                      type="checkbox"
                      checked={formData.consent}
                      onChange={e => setFormData({...formData, consent: e.target.checked})}
                      className="peer sr-only"
                    />
                    <div className="w-5 h-5 border-2 border-slate-200 rounded bg-white peer-checked:bg-brand peer-checked:border-brand transition-all" />
                    <Check className="absolute top-0.5 left-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
                    마케팅 정보 수신 및 개인정보 수집에 동의합니다. (선택)
                  </span>
                </label>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand text-white py-4 rounded-2xl text-lg font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-brand/20 flex items-center justify-center gap-2"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : '결과 확인하기'}
              </button>
            </form>
          )}

          {step === 'loading' && (
            <div className="text-center py-12">
              <Loader2 className="w-12 h-12 text-brand animate-spin mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-2">진단 결과를 분석하고 있어요</h2>
              <p className="text-slate-500">잠시만 기다려주세요...</p>
            </div>
          )}

          {step === 'result' && (
            <div className="text-center">
              {getResultType() === 'A' && (
                <>
                  <div className="inline-block px-4 py-1 bg-brand/10 text-brand rounded-full text-sm font-bold mb-4">Type A: 기초부터 탄탄히</div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">글로벌 커리어의 첫 단추를 끼울 준비가 되셨네요!</h2>
                  <p className="text-slate-600 mb-8 leading-relaxed text-left">
                    관심은 많지만 어디서부터 시작해야 할지 막막한 단계입니다. 글로벌 테크 업계의 전반적인 구조와 실무 영어의 기초를 먼저 다지는 것이 중요해요.
                  </p>
                  <div className="p-6 bg-slate-50 rounded-2xl mb-8 text-left">
                    <h4 className="font-bold mb-2">추천 코스: 테크영어 생존 플레이북</h4>
                    <p className="text-sm text-slate-500">해외 취업의 전체 그림을 그리고, 실무 영어의 기본기를 익히기에 가장 적합한 코스입니다.</p>
                  </div>
                </>
              )}
              {getResultType() === 'B' && (
                <>
                  <div className="inline-block px-4 py-1 bg-brand/10 text-brand rounded-full text-sm font-bold mb-4">Type B: 실전 감각 익히기</div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">이제 실전으로 뛰어들 준비가 거의 다 되셨어요!</h2>
                  <p className="text-slate-600 mb-8 leading-relaxed text-left">
                    방향은 잡혔지만, 실제 업무 상황에서 영어를 사용하는 것에 대한 두려움이 남아있는 단계입니다. 직접 문서를 써보고 피드백을 받으며 자신감을 키워야 해요.
                  </p>
                  <div className="p-6 bg-brand/5 border border-brand/10 rounded-2xl mb-8 text-left">
                    <h4 className="font-bold text-brand mb-2">추천 코스: PM 영어 부트캠프</h4>
                    <p className="text-sm text-slate-600">6주 동안 실제 PM 업무를 영어로 수행하며 1:1 피드백을 통해 실전 감각을 극대화할 수 있습니다.</p>
                  </div>
                </>
              )}
              {getResultType() === 'C' && (
                <>
                  <div className="inline-block px-4 py-1 bg-brand/10 text-brand rounded-full text-sm font-bold mb-4">Type C: 마무리 및 실전 투입</div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">이미 글로벌 인재로서의 역량을 갖추고 계시네요!</h2>
                  <p className="text-slate-600 mb-8 leading-relaxed text-left">
                    이미 지원 중이거나 곧 글로벌 환경에서 일하게 될 준비가 된 단계입니다. 더 정교한 비즈니스 커뮤니케이션과 네트워킹 전략이 필요할 때입니다.
                  </p>
                  <div className="p-6 bg-slate-900 text-white rounded-2xl mb-8 text-left">
                    <h4 className="font-bold mb-2 text-brand">추천 코스: PM 영어 부트캠프 (심화)</h4>
                    <p className="text-sm text-slate-400">실제 업무 환경에서의 설득력 있는 커뮤니케이션과 리더십 영어를 집중적으로 연마하세요.</p>
                  </div>
                </>
              )}
              
              <a 
                href={getResultType() === 'A' ? 'https://litt.ly/pmenglish/sale/5w2t3J0' : 'https://litt.ly/pmenglish/sale/coMDM63'}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-brand text-white py-4 rounded-2xl text-lg font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-brand/20 text-center"
              >
                코스 상세 보기
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = ({ onOpenQuiz }: { onOpenQuiz: () => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="font-display font-bold text-xl tracking-tighter">PM English</div>
      <button 
        onClick={onOpenQuiz}
        className="bg-brand text-brand-foreground px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
      >
        퀴즈로 코스 찾기 <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </nav>
);

const Hero = ({ onOpenQuiz }: { onOpenQuiz: () => void }) => (
  <section className="pt-32 pb-20 px-6">
    <div className="max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl md:text-2xl font-semibold text-slate-600 mb-4">글로벌 회사에서 일하고 싶은데,</h2>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 leading-tight">
          영어로 일할 수 있을까?
        </h1>
        <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
          토익 900이어도 Slack 한 줄이 어려운 이유가 있어요. <br className="hidden md:block" />
          시험 영어가 아닌 진짜 '상황 영어'를 시작하세요.
        </p>
        <button 
          onClick={onOpenQuiz}
          className="bg-brand text-brand-foreground px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-xl shadow-brand/20 flex items-center gap-2 mx-auto"
        >
          퀴즈로 코스 찾기 <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  </section>
);

const ProblemSection = () => (
  <section className="py-20 bg-slate-50 px-6">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center">이런 적 있지 않아요?</h2>
      <div className="space-y-4">
        {[
          "해외 공고를 보다가 Job Description 읽는 것부터 막혀서 창을 닫은 적 있다",
          "영어 이력서는 어떻게든 썼는데, 면접에서 뭐라고 말할지 상상이 안 된다",
          "글로벌 회사에서 일하는 사람 얘기를 들으면 \"나는 아직...\" 하고 주눅 든다",
          "영어 공부는 했는데, 업무 영어는 전혀 다른 세계 같다",
          "혼자 준비하고 있는데 맞는 건지 틀린 건지 알 수가 없다"
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm"
          >
            <div className="w-6 h-6 rounded border-2 border-slate-200 flex-shrink-0 mt-1" />
            <p className="text-lg text-slate-700">{item}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-12 text-center text-xl font-bold text-brand">하나라도 해당된다면, 잘 찾아오셨어요.</p>
    </div>
  </section>
);

const CauseSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">영어 실력이 부족한 게 아니에요.</h2>
      <p className="text-4xl md:text-5xl font-extrabold text-brand mb-12">경험이 없는 거예요.</p>
      
      <div className="text-lg text-slate-600 space-y-6 max-w-2xl mx-auto leading-relaxed">
        <p>글로벌 회사에서 쓰는 영어는 시험 영어가 아니에요. <strong>"상황 영어"</strong>예요.</p>
        <p>미팅에서 반대 의견을 낼 때, Slack에서 진행 상황을 공유할 때, 이메일에서 정중하게 거절할 때 — 이건 문법책에 없어요.</p>
        <p>교재를 더 보는 게 아니라, 실제 상황에서 써봐야 늘어요. 근데 써볼 수 있는 환경이 없죠.</p>
        <p className="text-2xl font-bold text-slate-900 pt-6">PM English는 그 환경을 만들어 드려요.</p>
      </div>
    </div>
  </section>
);

const ReviewCard = ({ review }: { review: Review }) => (
  <div className="min-w-[320px] md:min-w-[400px] bg-white p-8 rounded-3xl border border-slate-100 shadow-lg flex flex-col gap-6">
    <div className="flex items-center gap-4">
      <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full object-cover" referrerPolicy="no-referrer" />
      <div>
        <div className="font-bold text-slate-900">{review.name}</div>
        <div className="text-sm text-slate-500">{review.job} · {review.course}</div>
      </div>
    </div>
    <div className="relative">
      <Quote className="absolute -top-2 -left-2 w-8 h-8 text-brand/10 -z-0" />
      <p className="text-slate-700 leading-relaxed relative z-10">{review.content}</p>
    </div>
  </div>
);

const ReviewsSection = () => {
  const firstRow = REVIEWS.slice(0, Math.ceil(REVIEWS.length / 2));
  const secondRow = REVIEWS.slice(Math.ceil(REVIEWS.length / 2));

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">"겁이 줄었어요"가 가장 많이 듣는 말이에요</h2>
        <p className="text-slate-400 text-center">지금까지 30명 이상이 PM English를 거쳐갔어요</p>
      </div>
      
      <div className="flex flex-col gap-8">
        {/* First Row - Scrolls Left */}
        <div className="flex overflow-hidden group">
          <div className="flex gap-6 animate-marquee group-hover:pause-animation">
            {[...firstRow, ...firstRow].map((review, i) => (
              <div key={i} className="text-slate-900">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        {/* Second Row - Scrolls Right */}
        <div className="flex overflow-hidden group">
          <div className="flex gap-6 animate-marquee-reverse group-hover:pause-animation">
            {[...secondRow, ...secondRow].map((review, i) => (
              <div key={i} className="text-slate-900">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
          width: max-content;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 60s linear infinite;
          width: max-content;
        }
        .pause-animation {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

const IntroSection = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">글로벌 테크 업계의 실무와 영어를 동시에 배우는 코스</h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          PM이 실제로 쓰는 영어, 글로벌 팀에서 일하는 방식, 업무 문서를 다루는 법 — 테크 업계에서 일하고 싶은 사람이 알아야 할 것들을 실전 중심으로 다뤄요.
        </p>
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-700 font-medium">
          <Users className="w-4 h-4" /> 지금까지 30명 이상이 PM English를 거쳐갔어요
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100">
          <h3 className="text-2xl font-bold text-emerald-900 mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6" /> 이런 수업이에요
          </h3>
          <ul className="space-y-4 text-emerald-800">
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              <span><strong>한국어로 진행돼요.</strong> 수업 자체는 한국어로, 산출물(PRD, 이메일, Slack 메시지)을 영어로 작성해요.</span>
            </li>
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              <span><strong>PM이 실제 업무에서 만드는 문서를 직접 영어로 써보고, 피드백을 받아요.</strong></span>
            </li>
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              <span>"글로벌 테크 환경에서 일하는 감각"을 <strong>실무 과제를 통해</strong> 익혀요.</span>
            </li>
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              <span>예상보다 <strong>부트캠프에 가까워요.</strong> 매주 과제가 있고, 실제 PM이 하는 일을 해봐요.</span>
            </li>
          </ul>
        </div>

        <div className="p-8 bg-rose-50 rounded-3xl border border-rose-100">
          <h3 className="text-2xl font-bold text-rose-900 mb-6 flex items-center gap-2">
            <XCircle className="w-6 h-6" /> 이런 수업은 아니에요
          </h3>
          <ul className="space-y-4 text-rose-800">
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
              <span><strong>영어 회화 수업이 아니에요.</strong> 발음 교정, 프리토킹, 상황별 롤플레잉 중심이 아니에요.</span>
            </li>
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
              <span><strong>영어로 진행되는 수업이 아니에요.</strong> 수업은 한국어, 산출물이 영어예요.</span>
            </li>
            <li className="flex gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
              <span><strong>가벼운 표현 모음집이 아니에요.</strong> 인스타에서 보는 "이런 표현 써봐요" 콘텐츠와는 다른 깊이예요.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const FeatureSection = () => (
  <section className="py-24 bg-slate-50 px-6">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">6주 동안 실제로 하는 것들</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        {[
          {
            title: "1. AI가 쓴 글을, 인간의 눈으로 리뷰해요",
            desc: "AI가 작성한 PRD를 읽고, \"이 문장이 왜 실제 글로벌 팀에서 통하지 않는지\"를 짚어내는 연습을 해요. AI 시대에 PM에게 필요한 건 AI를 쓰는 것만이 아니라, AI의 결과물을 판단하는 눈이에요.",
            img: "https://picsum.photos/seed/ai-review/800/600"
          },
          {
            title: "2. 피그마 위에서 영어로 코멘트를 남겨요",
            desc: "실제 시나리오가 빌드된 피그마 화면을 보고, 디자이너나 개발자에게 보내는 영어 코멘트를 직접 작성해요. 글로벌 팀에서 매일 하는 일을 그대로 해보는 거예요.",
            img: "https://picsum.photos/seed/figma-comment/800/600"
          },
          {
            title: "3. \"이 영어가 왜 안 되는지\" 함께 읽어요",
            desc: "기획서에 흔히 쓰이는 영어 표현을 실시간으로 읽으면서, 왜 이게 테크 업계에서 프로페셔널하지 않은 표현인지 함께 체크해요. 혼자서는 절대 알 수 없는 감각이에요.",
            img: "https://picsum.photos/seed/live-review/800/600"
          },
          {
            title: "4. 포트폴리오 패키징 + 맞춤 학습 추천까지",
            desc: "6주가 끝나면 포트폴리오를 어떻게 구성하면 좋을지, 그리고 각자의 수준과 목표에 맞는 학습 리소스와 다음 스텝을 추천해 드려요. 코스가 끝나도 방향이 남아요.",
            img: "https://picsum.photos/seed/portfolio/800/600"
          }
        ].map((feature, i) => (
          <div key={i} className="group">
            <div className="aspect-video rounded-3xl overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-shadow">
              <img src={feature.img} alt={feature.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const InstructorSection = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden flex-shrink-0 shadow-2xl rotate-3">
        <img src="https://picsum.photos/seed/instructor/600/600" alt="Instructor" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">아기사자 PM · 부트캠프 코치</h2>
        <p className="text-xl text-brand font-bold mb-6">진짜 글로벌 현장에서 일한 사람</p>
        
        <div className="mb-8 space-y-2">
          {[
            "SaaS 제품/프로젝트 12개+ 런칭",
            "Crypto · AI 제품 런칭 경험",
            "원격 · 다문화 팀 실무 기반 커리큘럼",
            "원어민이 아닌 PM을 위한 실전형 영어 훈련"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-700 font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-brand" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
          <p>아프리카 지역학 전공, 비전공자 출신.</p>
          <p>미국대사관 연계 기관에서 시작해서 국내 SaaS PM을 거쳐, 뉴욕 블록체인 에이전시에서 유일한 한국인 PM으로 일했어요.</p>
          <p>원어민이 아닌 상태에서 글로벌 팀과 일하는 게 어떤 건지, 그 막막함과 성장 과정을 직접 겪은 사람이에요.</p>
        </div>
      </div>
    </div>
  </section>
);

const PricingSection = ({ onOpenQuiz }: { onOpenQuiz: () => void }) => (
  <section className="py-24 bg-slate-50 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">나에게 맞는 코스를 선택하세요</h2>
        <p className="text-slate-500">잘 모르겠다면? <button onClick={onOpenQuiz} className="text-brand font-bold underline">1분 진단 퀴즈로 확인하기 →</button></p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Bootcamp */}
        <div className="bg-white p-10 rounded-[40px] border-2 border-brand shadow-2xl relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 bg-brand text-white px-6 py-2 rounded-bl-2xl font-bold text-sm">5명 한정</div>
          <h3 className="text-3xl font-bold mb-2">PM 영어 부트캠프</h3>
          <p className="text-slate-500 mb-6">혼자 하는 건 한계. 피드백 받으면서 실전으로 가고 싶다면</p>
          
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-slate-400 line-through text-xl">800,000</span>
            <span className="text-4xl font-black text-slate-900">34만 8천원</span>
          </div>
          <div className="mb-8">
            <p className="text-sm text-brand font-medium">5기 얼리버드 가격이에요. 매 기수마다 커리큘럼이 강화되면서 가격이 조정돼요.</p>
          </div>

          <div className="space-y-6 mb-10 flex-grow">
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-sm text-slate-500 mb-1">1:1 코칭 시간당 환산 시</p>
              <p className="font-bold text-slate-900">42,500원</p>
            </div>
            
            <ul className="space-y-4">
              {[
                "PM 실무와 영어를 동시에 마스터하고 싶은 분",
                "협업 툴을 활용해 실제 PM 업무와 협업을 경험하고 싶은 분",
                "실전 프로젝트를 통해 실무 역량을 쌓고 싶은 분",
                "모든 산출물(PRD, 이메일 등) 1:1 피드백",
                "아기사자 PM이 직접 코칭하는 6주 소규모 실전 코스",
                "테크영어 생존 플레이북 평생 Access 제공"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-700">
                  <Check className="w-5 h-5 text-brand flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a 
            href="https://litt.ly/pmenglish/sale/coMDM63"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-brand text-brand-foreground py-5 rounded-2xl text-xl font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-brand/20 text-center"
          >
            PM 영어 부트캠프 신청하기
          </a>
        </div>

        {/* General Course */}
        <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-xl flex flex-col">
          <h3 className="text-3xl font-bold mb-2">테크영어 생존 플레이북</h3>
          <p className="text-slate-500 mb-6">해외취업, 뭐부터 해야 할지 모르겠다면 여기서 시작하세요</p>
          
          <div className="flex items-baseline gap-3 mb-8">
            <span className="text-slate-400 line-through text-xl">190,000</span>
            <span className="text-4xl font-black text-slate-900">120,000</span>
            <span className="text-slate-500">· 한 번 결제하면 평생 접근</span>
          </div>

          <div className="space-y-6 mb-10 flex-grow">
            <div className="font-bold text-slate-900">이런 분에게 맞아요</div>
            <ul className="space-y-4">
              {[
                "해외 테크 업계 구조부터 직무별 커리어 경로까지 전체 그림이 잡혀요",
                "채용 프로세스, 잡 서치 채널, 달러 버는 현실(계약/세금)까지",
                "영어 자기소개, 테크 용어 50선, Slack 약어 — 실무 영어 입문",
                "꼭 알아야 할 테크 용어 & 뉘앙스 50선",
                "디자이너와 개발자한테 일 잘한다고 칭찬받는 영어",
                "혼자 내 속도로 공부하는 셀프 학습 가이드"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-700">
                  <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a 
            href="https://litt.ly/pmenglish/sale/5w2t3J0"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-900 text-white py-5 rounded-2xl text-xl font-bold hover:bg-slate-800 transition-colors text-center"
          >
            플레이북 시작하기
          </a>
        </div>
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">자주 묻는 질문</h2>
        <div className="divide-y divide-slate-200">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-slate-200">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-brand transition-colors"
              >
                <span className="text-lg font-bold">{faq.question}</span>
                {openIndex === i ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-slate-600 leading-relaxed whitespace-pre-line">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ onOpenQuiz }: { onOpenQuiz: () => void }) => (
  <section className="py-24 bg-slate-900 text-white px-6 text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">아직 준비가 안 됐다고 느껴져도 괜찮아요.</h2>
      <p className="text-xl md:text-2xl text-slate-400 mb-12">준비가 되려면 시작해야 하니까요.</p>
      
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
        <a 
          href="https://litt.ly/pmenglish/sale/5w2t3J0"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-slate-900 px-8 py-5 rounded-2xl text-xl font-bold hover:bg-slate-100 transition-colors flex flex-col items-center"
        >
          <span>플레이북 시작하기</span>
          <span className="text-sm font-medium opacity-60">120,000</span>
        </a>
        <a 
          href="https://litt.ly/pmenglish/sale/coMDM63"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand text-white px-8 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition-transform flex flex-col items-center"
        >
          <span>PM 영어 부트캠프 신청하기</span>
          <span className="text-sm font-medium opacity-80">34만 8천원</span>
        </a>
      </div>

      <div className="mb-12">
        <button onClick={onOpenQuiz} className="text-brand font-bold underline text-lg">
          나에게 맞는 코스 1분 만에 찾기 →
        </button>
      </div>
      
      <a 
        href="https://litt.ly/pmenglish/sale/Kidji5N" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 mx-auto w-fit"
      >
        아직 글로벌 취업 자체가 막연하다면? <span className="underline font-bold">전자책부터 시작하기 →</span>
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-slate-100 text-center text-slate-400 text-sm">
    <div className="max-w-7xl mx-auto space-y-2">
      <p>문의: babylion.eun@gmail.com</p>
      <p>인스타그램: <a href="https://instagram.com/pm_english.kr" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">pm_english.kr</a></p>
      <p className="pt-4">© 2026 PM English. All rights reserved.</p>
    </div>
  </footer>
);

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onOpenQuiz={() => setIsQuizOpen(true)} />
      <main>
        <Hero onOpenQuiz={() => setIsQuizOpen(true)} />
        <ProblemSection />
        <CauseSection />
        <ReviewsSection />
        <IntroSection />
        <FeatureSection />
        <InstructorSection />
        <PricingSection onOpenQuiz={() => setIsQuizOpen(true)} />
        <FAQSection />
        <FinalCTA onOpenQuiz={() => setIsQuizOpen(true)} />
      </main>
      <Footer />
      
      <AnimatePresence>
        {isQuizOpen && (
          <QuizModal onClose={() => setIsQuizOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
