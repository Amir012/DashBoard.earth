export const toSentenceCase = (text:any) => {
    return text?.charAt(0)?.toUpperCase() + text?.slice(1)?.toLowerCase();
  };