import { batch20261209 } from "./question-bank-2026-12-09.mjs";

// Canonical question bank. Daily additions live in separate batch files.
// Math is stored as TeX/HTML fragments and rendered with MathJax.
const questionBank20261208 = [
  {
    id: "calc-limit-hyperbolic-001",
    subject: "calculus",
    topic: "函数极限",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`\[
      \lim_{x\to 0}\frac{\cosh x-\cos x}{x^2}
    \]`,
    options: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(2\)`],
    answerIndex: 2,
    answer: String.raw`\(1\)`,
    solution: {
      general: [
        String.raw`<p>利用
        \[
          \cosh x=1+\frac{x^2}{2}+o(x^2),\qquad
          \cos x=1-\frac{x^2}{2}+o(x^2).
        \]</p>`,
        String.raw`<p>相减得 \(\cosh x-\cos x=x^2+o(x^2)\)，故原极限为 \(1\)。</p>`
      ],
      quick: String.raw`双曲余弦和余弦的常数项都为 \(1\)，\(x^2\) 系数分别为 \(\frac12\) 和 \(-\frac12\)。`
    }
  },
  {
    id: "calc-inverse-derivative-001",
    subject: "calculus",
    topic: "反函数导数",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`<p>设 \(f(x)=x^5+x\)，其反函数为 \(g=f^{-1}\)，则 \(g'(2)=\)</p>`,
    options: [String.raw`\(\frac16\)`, String.raw`\(\frac15\)`, String.raw`\(2\)`, String.raw`\(6\)`],
    answerIndex: 0,
    answer: String.raw`\(\frac16\)`,
    solution: {
      general: [
        String.raw`<p>先求对应的原变量：\(f(1)=1^5+1=2\)，故 \(g(2)=1\)。</p>`,
        String.raw`<p>由反函数求导公式，
        \[
          g'(2)=\frac1{f'(g(2))}=\frac1{f'(1)}.
        \]</p>`,
        String.raw`<p>\(f'(x)=5x^4+1\)，所以 \(f'(1)=6\)，从而 \(g'(2)=\frac16\)。</p>`
      ],
      quick: String.raw`先找 \(f(1)=2\)，再取 \(f'(1)\) 的倒数。`
    }
  },
  {
    id: "calc-param-integral-001",
    subject: "calculus",
    topic: "定积分",
    difficulty: "中等偏难",
    type: "choice",
    stem: String.raw`\[
      \int_0^1\frac{x-1}{\ln x}\,dx
    \]`,
    options: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(\ln 2\)`, String.raw`\(\frac{\pi}{4}\)`],
    answerIndex: 2,
    answer: String.raw`\(\ln 2\)`,
    solution: {
      general: [
        String.raw`<p>\(x=0,1\) 处均为可去奇点。令
        \[
          F(a)=\int_0^1\frac{x^a-1}{\ln x}\,dx,\qquad a>-1.
        \]</p>`,
        String.raw`<p>在紧参数区间上可积分号下求导：
        \[
          F'(a)=\int_0^1x^a\,dx=\frac1{a+1}.
        \]</p>`,
        String.raw`<p>又 \(F(0)=0\)，所以
        \[
          F(1)=\int_0^1\frac{da}{a+1}=\ln2.
        \]</p>`
      ],
      quick: String.raw`把 \(x^a\) 对参数 \(a\) 从 \(0\) 积到 \(1\)，原积分就是 \(\int_0^1\int_0^1x^a\,da\,dx=\ln2\)。`
    }
  },
  {
    id: "calc-linear-ode-002",
    subject: "calculus",
    topic: "一阶线性微分方程",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`\[
      y'-2y=xe^{2x}
    \]`,
    options: [
      String.raw`\(y=e^{2x}\left(\frac{x^2}{2}+C\right)\)`,
      String.raw`\(y=e^{2x}(x+C)\)`,
      String.raw`\(y=e^{-2x}\left(\frac{x^2}{2}+C\right)\)`,
      String.raw`\(y=\frac{x^2}{2}+C\)`
    ],
    answerIndex: 0,
    answer: String.raw`\(y=e^{2x}\left(\frac{x^2}{2}+C\right)\)`,
    solution: {
      general: [
        String.raw`<p>乘以积分因子 \(e^{-2x}\)：
        \[
          \left(e^{-2x}y\right)'=x.
        \]</p>`,
        String.raw`<p>积分得 \(e^{-2x}y=x^2/2+C\)，故
        \[
          y=e^{2x}\left(\frac{x^2}{2}+C\right).
        \]</p>`
      ],
      quick: String.raw`标准形式下积分因子为 \(e^{\int-2dx}=e^{-2x}\)。`
    }
  },
  {
    id: "calc-extremum-two-vars-001",
    subject: "calculus",
    topic: "二元函数极值",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`<p>函数 \(f(x,y)=x^2+xy+y^2-3x-6y\) 的极小值点为</p>`,
    options: [
      String.raw`\((0,3)\)`,
      String.raw`\((3,0)\)`,
      String.raw`\((1,2)\)`,
      String.raw`\((2,1)\)`
    ],
    answerIndex: 0,
    answer: String.raw`\((0,3)\)`,
    solution: {
      general: [
        String.raw`<p>令偏导数为零：
        \[
          f_x=2x+y-3=0,\qquad f_y=x+2y-6=0.
        \]</p>`,
        String.raw`<p>解得 \(x=0,\ y=3\)。Hessian 矩阵为
        \[
          H=\begin{pmatrix}2&1\\1&2\end{pmatrix},
        \]</p>`,
        String.raw`<p>\(2>0\) 且 \(\det H=3>0\)，故该驻点为极小值点。</p>`
      ],
      quick: String.raw`配方：\(f=(x+\frac y2)^2+\frac34(y-4)^2-12\)，但直接检查偏导更稳妥。`
    }
  },
  {
    id: "calc-power-series-radius-001",
    subject: "calculus",
    topic: "数项级数",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>幂级数 \(\displaystyle\sum_{n=1}^{\infty}\frac{(x-3)^n}{n2^n}\) 的收敛半径为</p>`,
    options: [
      String.raw`\(1\)`,
      String.raw`\(2\)`,
      String.raw`\(3\)`,
      String.raw`\(+\infty\)`
    ],
    answerIndex: 1,
    answer: String.raw`\(2\)`,
    solution: {
      general: [
        String.raw`<p>由比值判别法，
        \[
          \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|
          =\frac{|x-3|}{2}.
        \]</p>`,
        String.raw`<p>当 \(|x-3|&lt;2\) 时收敛，当 \(|x-3|&gt;2\) 时发散，故收敛半径为 \(2\)。</p>`
      ],
      quick: String.raw`系数中 \(2^n\) 给出半径 \(2\)，\((x-3)\) 只平移中心。`
    }
  },
  {
    id: "linalg-eigenvalues-001",
    subject: "linear-algebra",
    topic: "矩阵特征值",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>矩阵 \(A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}\) 的特征值为</p>`,
    options: [
      String.raw`\(1,2\)`,
      String.raw`\(-1,-2\)`,
      String.raw`\(-1,2\)`,
      String.raw`\(1,-2\)`
    ],
    answerIndex: 1,
    answer: String.raw`\(-1,-2\)`,
    solution: {
      general: [
        String.raw`<p>特征多项式为
        \[
          \det(\lambda I-A)
          =\begin{vmatrix}\lambda&-1\\2&\lambda+3\end{vmatrix}
          =(\lambda+1)(\lambda+2).
        \]</p>`,
        String.raw`<p>故特征值为 \(-1,-2\)。</p>`
      ],
      quick: String.raw`由迹 \(-3\) 与行列式 \(2\)，立即得到两根 \(-1,-2\)。`
    }
  },
  {
    id: "linalg-rank-001",
    subject: "linear-algebra",
    topic: "矩阵的秩",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>矩阵
      \[
        A=\begin{pmatrix}
        1&2&3\\
        2&4&6\\
        1&1&1
        \end{pmatrix}
      \]
      的秩为</p>`,
    options: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`],
    answerIndex: 2,
    answer: String.raw`\(2\)`,
    solution: {
      general: [
        String.raw`<p>第二行是第一行的 \(2\) 倍，故秩至多为 \(2\)。第一行与第三行不成比例，线性无关，故秩为 \(2\)。</p>`
      ],
      quick: String.raw`删去第二行后，前两行已经线性无关。`
    }
  },
  {
    id: "prob-binomial-tail-001",
    subject: "probability",
    topic: "二项分布",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设 \(X\sim B(5,\frac13)\)，则 \(P(X\ge1)=\)</p>`,
    options: [
      String.raw`\(1-\left(\frac23\right)^5\)`,
      String.raw`\(\left(\frac13\right)^5\)`,
      String.raw`\(1-\left(\frac13\right)^5\)`,
      String.raw`\(\left(\frac23\right)^5\)`
    ],
    answerIndex: 0,
    answer: String.raw`\(1-\left(\frac23\right)^5\)`,
    solution: {
      general: [
        String.raw`<p>用对立事件：
        \[
          P(X\ge1)=1-P(X=0).
        \]</p>`,
        String.raw`<p>\(P(X=0)=(1-p)^n=(2/3)^5\)，故
        \(P(X\ge1)=1-(2/3)^5\)。</p>`
      ],
      quick: String.raw`至少成功一次，等价于排除五次全部失败。`
    }
  },
  {
    id: "prob-poisson-sum-001",
    subject: "probability",
    topic: "泊松分布可加性",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`<p>设 \(X,Y\) 相互独立，且 \(X\sim P(1),Y\sim P(1)\)，则 \(P(X+Y=2)=\)</p>`,
    options: [
      String.raw`\(e^{-2}\)`,
      String.raw`\(2e^{-2}\)`,
      String.raw`\(\frac12e^{-2}\)`,
      String.raw`\(4e^{-2}\)`
    ],
    answerIndex: 1,
    answer: String.raw`\(2e^{-2}\)`,
    solution: {
      general: [
        String.raw`<p>独立泊松变量之和仍服从泊松分布，参数相加：\(X+Y\sim P(2)\)。</p>`,
        String.raw`<p>因此
        \[
          P(X+Y=2)=e^{-2}\frac{2^2}{2!}=2e^{-2}.
        \]</p>`
      ],
      quick: String.raw`直接用泊松可加性，把参数 \(1\) 和 \(1\) 相加。`
    }
  },
  {
    id: "calc-limit-log-sin-001",
    subject: "calculus",
    topic: "极限与渐近展开",
    difficulty: "中等",
    type: "fill",
    stem: String.raw`\[
      \lim_{x\to0}\frac{\ln(1+\sin x)-\sin x}{x^2}.
    \]`,
    answer: String.raw`\(-\frac12\)`,
    solution: {
      general: [
        String.raw`<p>令 \(u=\sin x\)。由 \(\ln(1+u)=u-\frac{u^2}{2}+o(u^2)\)，</p>
        <p>\(\ln(1+\sin x)-\sin x=-\frac{\sin^2x}{2}+o(x^2)\)。</p>`,
        String.raw`<p>又 \(\sin x\sim x\)，所以原极限为 \(-1/2\)。</p>`
      ],
      quick: String.raw`把 \(\sin x\) 整体视为 \(u\)，只取 \(\ln(1+u)\) 的二阶项。`
    }
  },
  {
    id: "calc-arctan-definite-001",
    subject: "calculus",
    topic: "定积分",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`\[
      \int_0^{\pi/2}\frac{\cos x}{4+\sin^2x}\,dx.
    \]`,
    answer: String.raw`\(\frac12\arctan\frac12\)`,
    solution: {
      general: [
        String.raw`<p>令 \(u=\sin x\)，则 \(du=\cos x\,dx\)。于是</p>
        <p>\[
          I=\int_0^1\frac{du}{4+u^2}
          =\frac12\arctan\frac12.
        \]</p>`
      ],
      quick: String.raw`分子正好是 \(u=\sin x\) 的微分。`
    }
  },
  {
    id: "calc-series-coefficient-001",
    subject: "calculus",
    topic: "幂级数展开",
    difficulty: "中等",
    type: "fill",
    stem: String.raw`<p>\(e^{x^2}\sin x\) 的 Maclaurin 展开式中，\(x^5\) 的系数为 \(\underline{\qquad}\)。</p>`,
    answer: String.raw`\(\frac{41}{120}\)`,
    solution: {
      general: [
        String.raw`<p>展开：
        \[
          e^{x^2}=1+x^2+\frac{x^4}{2}+O(x^6),
          \qquad
          \sin x=x-\frac{x^3}{6}+\frac{x^5}{120}+O(x^7).
        \]</p>`,
        String.raw`<p>收集 \(x^5\) 项：
        \[
          \frac1{120}-\frac16+\frac12
          =\frac{41}{120}.
        \]</p>`
      ],
      quick: String.raw`只做 \(0+2+4\) 与 \(5+3+1\) 三组搭配。`
    }
  },
  {
    id: "calc-separable-ode-002",
    subject: "calculus",
    topic: "可分离变量微分方程",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`\[
      y'=y\sin x,\qquad y(0)=1.
    \]`,
    answer: String.raw`\(y=e^{1-\cos x}\)`,
    solution: {
      general: [
        String.raw`<p>分离变量：
        \[
          \frac{dy}{y}=\sin x\,dx.
        \]</p>`,
        String.raw`<p>积分得 \(\ln y=-\cos x+C\)。由 \(y(0)=1\) 得 \(C=1\)。</p>`,
        String.raw`<p>因此 \(y=e^{1-\cos x}\)。</p>`
      ],
      quick: String.raw`右端是 \(y\) 的线性函数，分离变量后左边直接积成 \(\ln y\)。`
    }
  },
  {
    id: "linalg-det-powers-001",
    subject: "linear-algebra",
    topic: "特征值与行列式",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`<p>设三阶矩阵 \(A\) 的特征值为 \(1,-2,3\)，则 \(\det(A^3)=\underline{\qquad}\)。</p>`,
    answer: String.raw`\(-216\)`,
    solution: {
      general: [
        String.raw`<p>行列式等于特征值之积：
        \[
          \det A=1\cdot(-2)\cdot3=-6.
        \]</p>`,
        String.raw`<p>又 \(\det(A^3)=(\det A)^3=(-6)^3=-216\)。</p>`
      ],
      quick: String.raw`\(A^3\) 的特征值为 \(1,-8,27\)，其乘积同样为 \(-216\)。`
    }
  },
  {
    id: "prob-binomial-variance-001",
    subject: "probability",
    topic: "指数分布数字特征",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`<p>设 \(X\sim B(5,\frac13)\)，则 \(D(2X-3)=\underline{\qquad}\)。</p>`,
    answer: String.raw`\(\frac{40}{9}\)`,
    solution: {
      general: [
        String.raw`<p>二项分布的方差为
        \[
          D(X)=np(1-p)=5\cdot\frac13\cdot\frac23=\frac{10}{9}.
        \]</p>`,
        String.raw`<p>又 \(D(2X-3)=4D(X)=40/9\)。</p>`
      ],
      quick: String.raw`平移不影响方差，乘 \(2\) 使方差乘 \(4\)。`
    }
  },
  {
    id: "calc-double-region-e-001",
    subject: "calculus",
    topic: "二重积分",
    difficulty: "中等",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>设区域
      \[
        D=\{(x,y):0\le x\le1,\ 0\le y\le x\}.
      \]
      计算
      \[
        \iint_D e^{x^2}\,dx\,dy.
      \]</p>`,
    answer: String.raw`\(\frac{e-1}{2}\)`,
    solution: {
      general: [
        String.raw`<p>按先 \(y\) 后 \(x\) 的次序积分：
        \[
          I=\int_0^1\left(\int_0^x e^{x^2}dy\right)dx.
        \]</p>`,
        String.raw`<p>内层积分为 \(xe^{x^2}\)，故
        \[
          I=\int_0^1xe^{x^2}dx
          =\frac12e^{x^2}\Big|_0^1
          =\frac{e-1}{2}.
        \]</p>`
      ],
      quick: String.raw`内层被积函数不含 \(y\)，长度为 \(x\)，立即化为 \(\int_0^1xe^{x^2}dx\)。`
    }
  },
  {
    id: "calc-rational-improper-002",
    subject: "calculus",
    topic: "有理分式积分",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>计算
      \[
        I=\int_0^1\frac{x^5}{1+x^3}\,dx.
      \]</p>`,
    answer: String.raw`\(\frac13(1-\ln2)\)`,
    solution: {
      general: [
        String.raw`<p>令 \(u=1+x^3\)，则 \(du=3x^2dx\)，且 \(x^3=u-1\)。</p>`,
        String.raw`<p>又 \(x^5dx=x^3\cdot x^2dx=(u-1)du/3\)，所以</p>
        <p>\[
          I=\frac13\int_1^2\frac{u-1}{u}du
          =\frac13(1-\ln2).
        \]</p>`
      ],
      quick: String.raw`把 \(x^5dx\) 拆成 \(x^3\cdot x^2dx\)，以 \(u=1+x^3\) 一次换元。`
    }
  },
  {
    id: "calc-nonresonance-ode-001",
    subject: "calculus",
    topic: "二阶常系数方程",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>求初值问题
      \[
        y''+4y=\cos x,\qquad y(0)=0,\quad y'(0)=1.
      \]</p>`,
    answer: String.raw`\(y=\frac12\sin2x-\frac13\cos2x+\frac13\cos x\)`,
    solution: {
      general: [
        String.raw`<p>齐次方程特征根为 \(\pm2i\)，故
        \[
          y_h=C_1\cos2x+C_2\sin2x.
        \]</p>`,
        String.raw`<p>右端频率不是 \(\pm2i\)，设 \(y_p=A\cos x\)。代入得
        \(3A=1\)，即 \(A=1/3\)。</p>`,
        String.raw`<p>通解为
        \[
          y=C_1\cos2x+C_2\sin2x+\frac13\cos x.
        \]</p>`,
        String.raw`<p>由 \(y(0)=0\) 得 \(C_1=-1/3\)；由 \(y'(0)=1\) 得 \(C_2=1/2\)。</p>`
      ],
      quick: String.raw`代入 \(y=A\cos x\) 得 \(3A\cos x=\cos x\)，直接得到 \(A=1/3\)。`
    }
  },
  {
    id: "calc-taylor-proof-001",
    subject: "calculus",
    topic: "泰勒定理证明",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>设 \(f\) 在 \([0,1]\) 上二阶可导，且
      \(f(0)=0,\ f'(0)=0,\ f(1)=1\)。证明存在
      \(\xi\in(0,1)\)，使 \(f''(\xi)=2\)。</p>`,
    answer: String.raw`存在 \(\xi\in(0,1)\)，使 \(f''(\xi)=2\)。`,
    solution: {
      general: [
        String.raw`<p>令 \(g(x)=f(x)-x^2\)，则
        \(g(0)=0,\ g'(0)=0,\ g(1)=0\)。</p>`,
        String.raw`<p>对 \(g\) 在 \(0\) 处使用带 Lagrange 余项的 Taylor 公式：
        \[
          g(1)=g(0)+g'(0)+\frac12g''(\xi),\qquad \xi\in(0,1).
        \]</p>`,
        String.raw`<p>代入三个已知值，得到
        \[
          0=0+0+\frac12(f''(\xi)-2),
        \]</p>
        <p>因此 \(f''(\xi)=2\)。</p>`
      ],
      quick: String.raw`构造 \(g=f-x^2\)，它在 \(0\) 处的函数值和导数都为零，Taylor 余项直接给出结论。`
    }
  },
  {
    id: "linalg-diagonalization-001",
    subject: "linear-algebra",
    topic: "实对称矩阵对角化",
    difficulty: "中等",
    type: "solution",
    pointsHint: 15,
    stem: String.raw`<p>设
      \[
        A=\begin{pmatrix}
        2&1&0\\
        1&2&0\\
        0&0&3
        \end{pmatrix}.
      \]
      求正交矩阵 \(Q\) 和对角矩阵 \(\Lambda\)，使
      \(Q^TAQ=\Lambda\)。</p>`,
    answer: String.raw`\(Q=\begin{pmatrix}1/\sqrt2&1/\sqrt2&0\\-1/\sqrt2&1/\sqrt2&0\\0&0&1\end{pmatrix}\)，
      \(\Lambda=\operatorname{diag}(1,3,3)\)。`,
    solution: {
      general: [
        String.raw`<p>特征多项式为
        \[
          \det(\lambda I-A)
          =(\lambda-3)\left((\lambda-2)^2-1\right)
          =(\lambda-3)^2(\lambda-1).
        \]</p>`,
        String.raw`<p>对应 \(\lambda=1\) 的特征向量可取
        \(v_1=(1,-1,0)^T\)；对应 \(\lambda=3\) 的特征向量可取
        \(v_2=(1,1,0)^T,\ v_3=(0,0,1)^T\)。</p>`,
        String.raw`<p>三个向量已两两正交，单位化后组成
        \[
          Q=\begin{pmatrix}
          \frac1{\sqrt2}&\frac1{\sqrt2}&0\\
          -\frac1{\sqrt2}&\frac1{\sqrt2}&0\\
          0&0&1
          \end{pmatrix}.
        \]</p>`,
        String.raw`<p>于是 \(Q^TAQ=\operatorname{diag}(1,3,3)\)。</p>`
      ],
      quick: String.raw`矩阵分块后，左上角 \(\begin{pmatrix}2&1\\1&2\end{pmatrix}\) 的两个特征向量就是 \((1,\pm1)\)，右下角 \(3\) 已独立。`
    }
  },
  {
    id: "prob-uniform-mle-001",
    subject: "probability",
    topic: "最大似然估计",
    difficulty: "中等",
    type: "solution",
    pointsHint: 15,
    stem: String.raw`<p>设 \(X_1,\ldots,X_n\) 是来自均匀分布 \(U(0,\theta)\) 的简单随机样本，\(\theta>0\) 未知。求 \(\theta\) 的最大似然估计。</p>`,
    answer: String.raw`\(\hat\theta=\max\{X_1,\ldots,X_n\}\)`,
    solution: {
      general: [
        String.raw`<p>单个观测的密度为
        \[
          f(x;\theta)=
          \begin{cases}
          \frac1\theta,&0<x<\theta,\\
          0,&\text{其他}.
          \end{cases}
        \]</p>`,
        String.raw`<p>似然函数只在 \(0<X_i<\theta\ (i=1,\ldots,n)\) 时非零，此时
        \[
          L(\theta)=\theta^{-n}.
        \]</p>`,
        String.raw`<p>约束条件等价于 \(\theta>\max_iX_i\)。而 \(L(\theta)\) 在可行范围内关于 \(\theta\) 递减，因此最大值在
        \(\theta=\max_iX_i\) 取得。</p>`,
        String.raw`<p>最大似然估计为
        \[
          \hat\theta=\max_{1\le i\le n}X_i.
        \]</p>`
      ],
      quick: String.raw`似然函数是 \(\theta^{-n}\)，要让所有样本都小于 \(\theta\)，同时使 \(\theta\) 尽量小。`
    }
  }
];

export const questionBank = [
  ...questionBank20261208,
  ...batch20261209
];
