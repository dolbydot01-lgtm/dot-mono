// Canonical question bank. Add new records here; do not edit generated paper files.
// Math is stored as TeX/HTML fragments and rendered with MathJax.
export const questionBank = [
  {
    id: "calc-limit-cos-product-001",
    subject: "calculus",
    topic: "函数极限",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`\[
      \lim_{x\to 0}\frac{1-\cos x\sqrt{\cos 2x}}{x^2}
    \]`,
    options: [String.raw`\(1\)`, String.raw`\(\frac32\)`, String.raw`\(2\)`, String.raw`\(\frac43\)`],
    answerIndex: 1,
    answer: String.raw`\(\frac32\)`,
    solution: {
      general: [
        String.raw`<p>利用 \(\cos u=1-\frac{u^2}{2}+o(u^2)\)。有
        \(\cos x=1-\frac{x^2}{2}+o(x^2)\)，且
        \(\sqrt{\cos 2x}=1-x^2+o(x^2)\)。</p>`,
        String.raw`<p>因此
        \[
          \cos x\sqrt{\cos2x}
          =\left(1-\frac{x^2}{2}\right)(1-x^2)+o(x^2)
          =1-\frac32x^2+o(x^2).
        \]</p>`,
        String.raw`<p>于是分子为 \(\frac32x^2+o(x^2)\)，原极限为 \(\frac32\)。</p>`
      ],
      quick: String.raw`各自保留到 \(x^2\) 项，系数相加：\(-\frac12-1=-\frac32\)，取相反数得 \(\frac32\)。`
    }
  },
  {
    id: "calc-inverse-derivative-001",
    subject: "calculus",
    topic: "反函数导数",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`<p>设 \(f(x)=x^3+x\)，其反函数为 \(g=f^{-1}\)，则 \(g'(2)=\)</p>`,
    options: [String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(2\)`, String.raw`\(4\)`],
    answerIndex: 0,
    answer: String.raw`\(\frac14\)`,
    solution: {
      general: [
        String.raw`<p>先求对应的原变量：\(f(1)=1^3+1=2\)，故 \(g(2)=1\)。</p>`,
        String.raw`<p>由反函数求导公式，
        \[
          g'(2)=\frac1{f'(g(2))}=\frac1{f'(1)}.
        \]</p>`,
        String.raw`<p>\(f'(x)=3x^2+1\)，所以 \(f'(1)=4\)，从而 \(g'(2)=\frac14\)。</p>`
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
    id: "calc-linear-ode-001",
    subject: "calculus",
    topic: "一阶线性微分方程",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`\[
      (1+x^2)y'+2xy=\frac1{1+x^2}
    \]`,
    options: [
      String.raw`\(y=\dfrac{\arctan x+C}{1+x^2}\)`,
      String.raw`\(y=\dfrac{x+C}{1+x^2}\)`,
      String.raw`\(y=(\arctan x+C)(1+x^2)\)`,
      String.raw`\(y=\dfrac{\tan x+C}{1+x^2}\)`
    ],
    answerIndex: 0,
    answer: String.raw`\(y=\dfrac{\arctan x+C}{1+x^2}\)`,
    solution: {
      general: [
        String.raw`<p>左端恰为 \(\bigl((1+x^2)y\bigr)'\)。于是
        \[
          \bigl((1+x^2)y\bigr)'=\frac1{1+x^2}.
        \]</p>`,
        String.raw`<p>积分得 \((1+x^2)y=\arctan x+C\)，故
        \[
          y=\frac{\arctan x+C}{1+x^2}.
        \]</p>`
      ],
      quick: String.raw`直接识别乘积导数，无需套一阶线性方程公式。`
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
    id: "calc-series-alternating-001",
    subject: "calculus",
    topic: "数项级数",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>级数 \(\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}n\)</p>`,
    options: [
      String.raw`绝对收敛`,
      String.raw`条件收敛`,
      String.raw`发散`,
      String.raw`敛散性无法判断`
    ],
    answerIndex: 1,
    answer: String.raw`条件收敛`,
    solution: {
      general: [
        String.raw`<p>交错级数 \(\sum(-1)^{n-1}/n\) 满足 Leibniz 判别法，所以收敛。</p>`,
        String.raw`<p>但绝对值级数为调和级数，发散。因此原级数条件收敛。</p>`
      ],
      quick: String.raw`原级数收敛；绝对值级数发散。`
    }
  },
  {
    id: "linalg-det-inverse-scalar-001",
    subject: "linear-algebra",
    topic: "行列式与逆矩阵",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设 \(A\) 为三阶可逆矩阵，且 \(\det A=2\)，则 \(\det(2A^{-1})=\)</p>`,
    options: [String.raw`\(\frac12\)`, String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(16\)`],
    answerIndex: 2,
    answer: String.raw`\(4\)`,
    solution: {
      general: [
        String.raw`<p>利用 \(\det(cA)=c^3\det A\) 及 \(\det(A^{-1})=1/\det A\)：
        \[
          \det(2A^{-1})=2^3\det(A^{-1})=8\cdot\frac12=4.
        \]</p>`
      ],
      quick: String.raw`三阶矩阵整体乘 \(2\) 会使行列式乘 \(2^3\)。`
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
    id: "prob-binomial-pmf-001",
    subject: "probability",
    topic: "二项分布",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设 \(X\sim B(10,0.2)\)，则 \(P(X=2)=\)</p>`,
    options: [
      String.raw`\(\binom{10}{2}(0.2)^2(0.8)^8\)`,
      String.raw`\(\binom{10}{2}(0.2)^8(0.8)^2\)`,
      String.raw`\((0.2)^2(0.8)^8\)`,
      String.raw`\(\binom{10}{2}(0.2)^2\)`
    ],
    answerIndex: 0,
    answer: String.raw`\(\binom{10}{2}(0.2)^2(0.8)^8\)`,
    solution: {
      general: [
        String.raw`<p>二项分布的概率质量函数为
        \[
          P(X=k)=\binom nk p^k(1-p)^{n-k}.
        \]</p>`,
        String.raw`<p>代入 \(n=10,\ p=0.2,\ k=2\) 即得结果。</p>`
      ],
      quick: String.raw`固定成功 \(2\) 次、失败 \(8\) 次，并乘选择成功位置的方法数。`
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
    id: "calc-limit-csc-001",
    subject: "calculus",
    topic: "极限与渐近展开",
    difficulty: "中等",
    type: "fill",
    stem: String.raw`\[
      \lim_{x\to0}\left(\frac1{\sin^2x}-\frac1{x^2}\right).
    \]`,
    answer: String.raw`\(\frac13\)`,
    solution: {
      general: [
        String.raw`<p>\(\sin x=x-\frac{x^3}{6}+o(x^3)\)，故
        \[
          \sin^2x=x^2-\frac{x^4}{3}+o(x^4).
        \]</p>`,
        String.raw`<p>于是
        \[
          \frac1{\sin^2x}
          =\frac1{x^2}\left(1-\frac{x^2}{3}+o(x^2)\right)^{-1}
          =\frac1{x^2}+\frac13+o(1).
        \]</p>`,
        String.raw`<p>极限为 \(\frac13\)。</p>`
      ],
      quick: String.raw`通分后对 \(x-\sin x\) 与 \(x+\sin x\) 分别展开。`
    }
  },
  {
    id: "calc-definite-trig-001",
    subject: "calculus",
    topic: "定积分",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`\[
      \int_0^{\pi/2}\sin^2x\cos^2x\,dx.
    \]`,
    answer: String.raw`\(\frac{\pi}{16}\)`,
    solution: {
      general: [
        String.raw`<p>利用 \(\sin x\cos x=\frac12\sin2x\)，得
        \[
          \sin^2x\cos^2x=\frac14\sin^22x.
        \]</p>`,
        String.raw`<p>所以
        \[
          I=\frac14\int_0^{\pi/2}\sin^22x\,dx
          =\frac14\cdot\frac\pi4=\frac\pi{16}.
        \]</p>`
      ],
      quick: String.raw`\(\sin^2x\cos^2x\) 在四分之一周期上的积分为 \(\pi/16\)。`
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
    id: "calc-separable-ode-001",
    subject: "calculus",
    topic: "可分离变量微分方程",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`\[
      y'=x(1+y^2),\qquad y(0)=1.
    \]`,
    answer: String.raw`\(y=\tan\left(\frac{x^2}{2}+\frac\pi4\right)\)`,
    solution: {
      general: [
        String.raw`<p>分离变量：
        \[
          \frac{dy}{1+y^2}=x\,dx.
        \]</p>`,
        String.raw`<p>积分得 \(\arctan y=x^2/2+C\)。由 \(y(0)=1\) 得 \(C=\pi/4\)。</p>`,
        String.raw`<p>因此 \(y=\tan(x^2/2+\pi/4)\)，局部定义域可取 \(|x|<\sqrt{\pi/2}\)。</p>`
      ],
      quick: String.raw`\(\int dy/(1+y^2)=\arctan y\)，直接分离即可。`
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
    id: "prob-exp-second-moment-001",
    subject: "probability",
    topic: "指数分布数字特征",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`<p>设 \(X\sim E(2)\)，则 \(E(X^2)=\underline{\qquad}\)。</p>`,
    answer: String.raw`\(\frac12\)`,
    solution: {
      general: [
        String.raw`<p>若 \(X\sim E(\lambda)\)，则 \(E(X)=1/\lambda,\ D(X)=1/\lambda^2\)。</p>`,
        String.raw`<p>因此
        \[
          E(X^2)=D(X)+[E(X)]^2
          =\frac1{\lambda^2}+\frac1{\lambda^2}
          =\frac2{\lambda^2}.
        \]</p>`,
        String.raw`<p>代入 \(\lambda=2\)，得 \(1/2\)。</p>`
      ],
      quick: String.raw`指数分布二阶矩为 \(2/\lambda^2\)。`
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
    id: "calc-log-rational-integral-001",
    subject: "calculus",
    topic: "积分换元与对称性",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>计算
      \[
        I=\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx.
      \]</p>`,
    answer: String.raw`\(\frac{\pi}{8}\ln2\)`,
    solution: {
      general: [
        String.raw`<p>令 \(x=\tan\theta\)，则 \(\theta:0\to\pi/4\)，且
        \[
          I=\int_0^{\pi/4}\ln(1+\tan\theta)d\theta.
        \]</p>`,
        String.raw`<p>利用
        \[
          1+\tan\theta
          =\frac{\sqrt2\cos(\theta-\pi/4)}{\cos\theta},
        \]</p>`,
        String.raw`<p>得到
        \[
          I=\frac\pi8\ln2
          +\int_0^{\pi/4}\ln\cos(\pi/4-\theta)d\theta
          -\int_0^{\pi/4}\ln\cos\theta\,d\theta.
        \]</p>`,
        String.raw`<p>最后两个积分由代换 \(u=\pi/4-\theta\) 相等，故相消，结果 \(I=\frac\pi8\ln2\)。</p>`
      ],
      quick: String.raw`利用 \(\int_0^{\pi/4}\ln(1+\tan\theta)d\theta\) 的余弦对称配对，可跳过对数积分求值。`
    }
  },
  {
    id: "calc-resonance-ode-001",
    subject: "calculus",
    topic: "二阶常系数非齐次方程",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>求初值问题
      \[
        y''+4y=\sin2x,\qquad y(0)=0,\quad y'(0)=1.
      \]</p>`,
    answer: String.raw`\(y=\frac58\sin2x-\frac x4\cos2x\)`,
    solution: {
      general: [
        String.raw`<p>齐次方程特征根为 \(\pm2i\)，故
        \[
          y_h=C_1\cos2x+C_2\sin2x.
        \]</p>`,
        String.raw`<p>右端与齐次解共振，设
        \[
          y_p=x(A\cos2x+B\sin2x).
        \]</p>
        <p>代入得 \(y_p=-\frac x4\cos2x\)。</p>`,
        String.raw`<p>通解为
        \[
          y=C_1\cos2x+C_2\sin2x-\frac x4\cos2x.
        \]</p>`,
        String.raw`<p>由 \(y(0)=0\) 得 \(C_1=0\)；由 \(y'(0)=1\) 得 \(C_2=5/8\)。</p>`
      ],
      quick: String.raw`把 \(\sin2x\) 看作复指数方程的虚部，前因子取 \(1/(2i)\) 可一步得到 \(-\frac x4\cos2x\)。`
    }
  },
  {
    id: "calc-mvt-two-points-001",
    subject: "calculus",
    topic: "中值定理",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>设 \(f\) 在 \([0,1]\) 上连续，在 \((0,1)\) 内可导，且
      \(f(0)=0,\ f(1)=1\)。证明存在不同的
      \(\xi,\eta\in(0,1)\)，使</p>
      \[
        f'(\xi)+f'(\eta)=2.
      \]`,
    answer: String.raw`分别对 \([0,\frac12]\) 与 \([\frac12,1]\) 使用 Lagrange 中值定理。`,
    solution: {
      general: [
        String.raw`<p>在 \([0,\frac12]\) 上应用 Lagrange 中值定理，存在
        \(\xi\in(0,\frac12)\)，使
        \[
          f'(\xi)=\frac{f(1/2)-f(0)}{1/2}=2f(1/2).
        \]</p>`,
        String.raw`<p>在 \([\frac12,1]\) 上应用 Lagrange 中值定理，存在
        \(\eta\in(\frac12,1)\)，使
        \[
          f'(\eta)=\frac{f(1)-f(1/2)}{1/2}
          =2(1-f(1/2)).
        \]</p>`,
        String.raw`<p>两式相加得 \(f'(\xi)+f'(\eta)=2\)。由于
        \(\xi<1/2<\eta\)，两点不同。</p>`
      ],
      quick: String.raw`中点把两段增量补成整体，未知的 \(f(1/2)\) 自动消去。`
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
