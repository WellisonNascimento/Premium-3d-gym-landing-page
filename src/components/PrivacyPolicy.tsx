import { CONTACT } from "../data/site";

const PRIVACY_EMAIL = CONTACT.privacyEmail;
const SUPPORT_EMAIL = CONTACT.email;

export function PrivacyPolicy() {
  return (
    <div className="privacy">
      <p className="privacy__updated">Última atualização: janeiro de 2026</p>
      <p className="privacy__lead">
        Esta política explica, em português claro, como a IronFit Club trata dados pessoais e quais
        são os seus direitos como titular, em conformidade com a Lei Geral de Proteção de Dados
        (Lei nº 13.709/2018).
      </p>

      <div className="privacy__notice">
        <strong>Importante:</strong> este site é um projeto de demonstração. Nenhum dado informado é
        transmitido a servidores, enviado a terceiros ou gravado em localStorage, sessionStorage,
        IndexedDB ou cookies. Os cálculos de IMC e gasto calórico acontecem apenas na memória da aba.
      </div>

      <section>
        <h3>1. Quais dados são tratados</h3>
        <p>
          No formulário de aula experimental, solicitamos nome, e-mail, WhatsApp, unidade,
          modalidade, período de preferência e plano de interesse. Na calculadora, peso, altura,
          idade e nível de atividade são digitados, mas processados exclusivamente em memória.
        </p>
        <p>
          Não solicitamos CPF, dados bancários, dados de cartão ou dados sensíveis. Pagamentos, quando
          existirem, devem ocorrer em ambiente do parceiro certificado, fora desta página.
        </p>
      </section>

      <section>
        <h3>2. Para que os dados são usados</h3>
        <p>
          Os dados de contato são necessários para confirmar a visita, apresentar a unidade e
          responder a dúvidas sobre planos. A base legal é o seu consentimento (art. 7º, I, da LGPD)
          e a execução de procedimentos preliminares à contratação (art. 7º, V).
        </p>
        <p>
          Os dados informados na calculadora têm finalidade educativa e de autoconhecimento. Eles não
          são usados para perfilamento, publicidade ou decisões automatizadas.
        </p>
      </section>

      <section>
        <h3>3. O que não fazemos</h3>
        <ul>
          <li>Não gravamos peso, altura, idade ou dados de saúde no navegador.</li>
          <li>Não armazenamos telefone, e-mail ou nome em cookies ou storage local.</li>
          <li>Não vendemos, alugamos ou cedemos dados pessoais a terceiros.</li>
          <li>Não expomos chaves de API, segredos ou tokens no código cliente.</li>
          <li>Não usamos valores de preço enviados pelo navegador no cálculo da cobrança.</li>
        </ul>
      </section>

      <section>
        <h3>4. Segurança e retenção</h3>
        <p>
          Em produção, a transmissão deve ocorrer por HTTPS/TLS, com Content-Security-Policy,
          validação de entradas também no servidor, proteção anti-bot, controle de acesso e
          registro de auditoria. Dados de contato devem ser retidos apenas pelo tempo necessário à
          finalidade declarada, com exclusão segura quando solicitado ou quando a campanha terminar.
        </p>
      </section>

      <section>
        <h3>5. Compartilhamento</h3>
        <p>
          Não há compartilhamento de dados nesta demonstração. Em produção, ferramentas de CRM,
          comunicação e hospedagem podem atuar como operadoras, sempre sob contrato e com
          finalidade limitada. Transferências internacionais, se ocorrerem, devem seguir os artigos
          33 e seguintes da LGPD.
        </p>
      </section>

      <section>
        <h3>6. Seus direitos</h3>
        <p>
          Você pode solicitar confirmação de tratamento, acesso, correção, anonimização,
          portabilidade, eliminação de dados, informação sobre compartilhamento e revogação do
          consentimento. Para exercer seus direitos, fale com o nosso encarregado de dados.
        </p>
        <p>
          <strong>Encarregado (DPO):</strong>{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>
          <br />
          <strong>Canal de atendimento:</strong>{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
        <p>
          Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </section>

      <section>
        <h3>7. Cookies e rastreamento</h3>
        <p>
          Esta página não utiliza cookies de publicidade, pixels de rastreamento ou ferramentas de
          analytics de terceiros. Imagens recebem cache do provedor apenas para entrega do conteúdo.
          Em uma versão de produção, um banner de consentimento deve preceder qualquer tecnologia
          de medição não essencial.
        </p>
      </section>
    </div>
  );
}
