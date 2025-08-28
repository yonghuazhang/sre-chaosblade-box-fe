import React from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  children: string;
  className?: string | undefined;
};

const Translation:React.FC<Props> = (props) => {
  const t:any = useTranslation().t;
  const { children, className = '' } = props;
  return <span className={className}>{t(children)}</span>;
};
export default Translation;
