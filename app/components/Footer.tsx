"use client";


export default function Footer() {
  return (
    <footer className="py-6 px-4 mt-auto border-t border-gray-100">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="rounded">
            <rect width="32" height="32" rx="6.85714" fill="#160829"/>
            <circle cx="15.9994" cy="17.1863" r="5.71429" fill="url(#paint0_linear_footer)"/>
            <path d="M13.6904 3.49523C13.7797 3.40617 13.9257 3.40529 14.0088 3.50012C14.4441 3.99784 14.7278 4.61287 14.8223 5.27062C14.9275 6.00398 14.7918 6.75237 14.4365 7.40246C14.081 8.05262 13.5239 8.57075 12.8496 8.87805C12.4014 9.08227 11.9167 9.18542 11.4297 9.18566V9.18664H11.4287C9.53564 9.18694 8.00134 10.7213 8.00098 12.6144V21.7579C8.00113 23.6512 9.53551 25.1863 11.4287 25.1866H20.5723C22.4656 25.1865 24.0008 23.6513 24.001 21.7579V12.6144C24.0006 10.7212 22.4655 9.18679 20.5723 9.18664H19.4297V9.19348C18.8256 9.19351 18.2456 9.43343 17.8184 9.86047C17.3911 10.2877 17.1515 10.8676 17.1514 11.4718H17.1426V16.2413L18.1494 15.2355C18.5957 14.7899 19.3195 14.7896 19.7656 15.2355C20.211 15.6816 20.211 16.4055 19.7656 16.8517L16.8096 19.8068C16.6566 19.9596 16.4701 20.0585 16.2744 20.1066C16.2311 20.1173 16.1867 20.1264 16.1426 20.132C16.0958 20.1377 16.048 20.1407 16.001 20.1407C15.7083 20.141 15.4148 20.0299 15.1914 19.8068L12.2363 16.8517C11.7903 16.4054 11.7902 15.6817 12.2363 15.2355C12.6826 14.7898 13.4064 14.7896 13.8525 15.2355L14.8564 16.2394V11.4718H14.8584C14.8585 10.2595 15.34 9.09659 16.1973 8.23937C17.0545 7.38233 18.2175 6.90055 19.4297 6.90051H20.5723L20.8662 6.90832C23.8852 7.06145 26.2858 9.55745 26.2861 12.6144V21.7579L26.2793 22.0519C26.1311 24.9736 23.788 27.3168 20.8662 27.465L20.5723 27.4718H11.4287C8.37174 27.4715 5.87579 25.0709 5.72266 22.0519L5.71484 21.7579V12.6144C5.7152 9.45895 8.27425 6.90081 11.4297 6.90051C11.5916 6.90021 11.7533 6.86684 11.9023 6.79895C12.1271 6.69646 12.3131 6.5235 12.4316 6.30676C12.5501 6.09002 12.5946 5.84033 12.5596 5.59582C12.5354 5.42717 12.4739 5.26655 12.3809 5.12609C12.3112 5.02089 12.3092 4.87743 12.3984 4.7882L13.6904 3.49523Z" fill="white"/>
            <defs>
              <linearGradient id="paint0_linear_footer" x1="19.9994" y1="13.1863" x2="10.2852" y2="17.7578" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A841FF"/>
                <stop offset="1" stopColor="#36A2FF"/>
              </linearGradient>
            </defs>
          </svg>
          Jar Help Center
        </div>
        <div className="flex gap-6 text-xs text-gray-400">
          <a href="https://www.myjar.app/" target="_blank" rel="noopener noreferrer" className="hover:text-violet-600 transition-colors">Privacy Policy</a>
          <a href="https://www.myjar.app/" target="_blank" rel="noopener noreferrer" className="hover:text-violet-600 transition-colors">Terms of Service</a>
          <a href="https://www.myjar.app/" target="_blank" rel="noopener noreferrer" className="hover:text-violet-600 transition-colors">Grievance Redressal</a>
        </div>
      </div>
    </footer>
  );
}
