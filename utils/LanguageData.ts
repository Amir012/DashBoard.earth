
export const LanguageTranslation=(text:string,language:any)=>{
  const value= language?.languageDictionaries?.nodes?.find((item)=> item?.name?.toUpperCase()===text?.toUpperCase())
  return value?.translated
}

export const ImageTranslation=(text:string,language:any)=>{
  const value= language?.languageDictionaries?.nodes?.find((item)=> item?.name?.toUpperCase()===text?.toUpperCase())
  return value?.image?.url
}