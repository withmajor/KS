
import React from 'react';
import { CalculatedSheetData } from '../services/models';

interface FloatGlassReportProps {
    reportData: CalculatedSheetData;
}

const FloatGlassReport: React.FC<FloatGlassReportProps> = ({ reportData }) => {
    const data = reportData;

    const cell = 'border border-black p-1 text-center align-middle text-[10px] h-8';
    const headerCell = `${cell} font-bold bg-slate-200`;
    const judgmentCell = `${cell} font-bold`;
    const standardCell = `${cell} text-left`;
    const resultCell = `${cell} bg-yellow-50`;

    return (
        <div className="p-2 bg-white overflow-x-auto">
            <h1 className="text-2xl font-bold text-center mb-2">인수 검사 성적서</h1>
            <table className="w-full border-collapse border-2 border-black table-fixed">
                <tbody>
                    <tr>
                        <td className={headerCell} colSpan={2}>제품명</td>
                        <td className={cell} colSpan={3}>{data.productName}</td>
                        <td className={headerCell}>종류 및 규격</td>
                        <td className={cell} colSpan={3}>{data.spec}</td>
                    </tr>
                    <tr>
                        <td className={headerCell} colSpan={2}>검사일자</td>
                        <td className={cell} colSpan={3}>{data.inspectionDate}</td>
                        <td className={headerCell}>로트크기</td>
                        <td className={cell} colSpan={3}>{data.lotSize}</td>
                    </tr>
                    <tr>
                        <td className={headerCell} colSpan={2}>로트번호</td>
                        <td className={cell} colSpan={3}>{data.lotNo}</td>
                        <td className={headerCell}>검사자</td>
                        <td className={cell} colSpan={3}>{data.inspector}</td>
                    </tr>
                    <tr>
                        <td className={headerCell} colSpan={2}>검사방식</td>
                        <td className={cell} colSpan={7}>KS Q ISO 2859-1 AQL지표형샘플링검사 (특별검사, S-1) 단, 겉모양I 제외</td>
                    </tr>
                    <tr>
                        <td className={headerCell} rowSpan={2} colSpan={2}>검사 항목</td>
                        <td className={headerCell} rowSpan={2} colSpan={3}>판 정 기 준</td>
                        <td className={headerCell} rowSpan={2}>검사 조건</td>
                        <td className={headerCell}>검사결과</td>
                        <td className={headerCell} rowSpan={2}>판정</td>
                    </tr>
                    <tr>
                        <td className={headerCell}>n1</td>
                    </tr>
                    <tr>
                        <td className={cell} colSpan={2}>겉모양</td>
                        <td className={standardCell} colSpan={3}>사용상 지장있는 흠집 또는 파손 등이 없을 것</td>
                        <td className={cell} rowSpan={12}>
                            보통검사<br/>
                            1회 샘플링검사<br/>
                            AQL 4.0%<br/>
                            (메로트)
                        </td>
                        <td className={resultCell}>{data.geom_result}</td>
                        <td className={judgmentCell} rowSpan={12}>{data.main_judgement}</td>
                    </tr>
                    <tr>
                        <td className={cell} colSpan={2}>모양</td>
                        <td className={standardCell} colSpan={3}>정사각형 또는 직사각형이어야 한다.</td>
                        <td className={resultCell}>{data.shape_result}</td>
                    </tr>
                    <tr>
                        <td className={cell} rowSpan={3}>치수<br/>(표시치수)</td>
                        <td className={cell}>두께</td>
                        <td className={standardCell} colSpan={3}>
                            <table className="w-full h-full"><tbody>
                                <tr><td className="w-1/4">5, 6</td><td className="w-3/4">± 0.3mm</td></tr>
                                <tr><td>8, 10</td><td>± 0.6mm</td></tr>
                                <tr><td>12, 15</td><td>± 0.8mm</td></tr>
                            </tbody></table>
                        </td>
                        <td className={resultCell}>{data.dim_thick_result}</td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 text-center align-middle text-[10px] h-12" >길이, 나비</td>
                        <td className={standardCell} colSpan={3}>
                            <table className="w-full h-full"><tbody>
                                <tr><td className="w-1/2">3000 이하</td><td className="w-1/2">±2</td></tr>
                                <tr><td>3000~5000</td><td>±3</td></tr>
                            </tbody></table>
                        </td>
                        <td className={resultCell} rowSpan={2}>{data.dim_len_wd_result}</td>
                    </tr>
                     <tr>
                        <td className="border border-black p-1 text-center align-middle text-[10px] h-12">두께 허용차</td>
                        <td className={standardCell} colSpan={3}>
                           <table className="w-full h-full"><tbody>
                                <tr><td className="w-1/2">3000 이하</td><td className="w-1/2">-1</td></tr>
                                <tr><td>3000~5000</td><td>±4</td></tr>
                            </tbody></table>
                        </td>
                    </tr>
                    <tr>
                        <td className={cell} colSpan={2}>상품명</td>
                        <td className={standardCell} colSpan={3}>플로트 판유리 일 것</td>
                        <td className={resultCell}>{data.productName_result}</td>
                    </tr>
                    <tr>
                        <td className={cell} rowSpan={6}>겉모양 I<br/>(표1참조)</td>
                        <td className={cell}>기포</td>
                        <td className={standardCell} colSpan={3}>기포 개수의 허용 상한이하.</td>
                        <td className={resultCell}>{data.bubble_result}</td>
                    </tr>
                    <tr>
                        <td className={cell}>이물</td>
                        <td className={standardCell} colSpan={3}>이물 개수의 허용 상한이하.</td>
                        <td className={resultCell}>{data.foreignMatter_result}</td>
                    </tr>
                    <tr>
                        <td className={cell}>점상결점 밀집도</td>
                        <td className={standardCell} colSpan={3}>길이 1.5mm 이상의 기포 및 크기 1.0mm 이상의 이물에 대해 2개의 기포와 기포, 이물과 이물 또는 기포와 이물간의 거리가 15cm 이상일 것</td>
                        <td className={resultCell}>{data.density_result}</td>
                    </tr>
                    <tr>
                        <td className={cell}>선상, 대상결점</td>
                        <td className={standardCell} colSpan={3}>육안으로 식별되는 것이 없을 것</td>
                        <td className={resultCell}>{data.linear_defect_result}</td>
                    </tr>
                    <tr>
                        <td className={cell}>흠</td>
                        <td className={standardCell} colSpan={3}>흠 길이의 허용 상한이하.</td>
                        <td className={resultCell}>{data.scar_result}</td>
                    </tr>
                    <tr>
                        <td className={cell}>파상</td>
                        <td className={standardCell} colSpan={3}>직선 줄무늬 모양이 비뚤어져 보이지 않을 것</td>
                        <td className={resultCell}>{data.waviness_result}</td>
                    </tr>
                    <tr>
                        <td className={headerCell} colSpan={2}>특기 사항</td>
                        <td className={cell} colSpan={4}>{data.notes}</td>
                        <td className={headerCell} colSpan={2}>종합판정</td>
                        <td className={judgmentCell}>{data.overall_judgement}</td>
                    </tr>
                    <tr>
                        <td className={cell} colSpan={9}>(합)한양특수유리 D-101-01 Rev.0</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default FloatGlassReport;
